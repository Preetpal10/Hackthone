import { SERVICES } from '../data/sevapathData';
import {
  CitizenDocument,
  CitizenProfile,
  QuestionnaireQuestion,
  ServiceId,
} from '../types';
import { isDocumentExpired } from './documentService';
import { calculateAgeFromDob } from './profileService';

export interface ProfilePrefillDerivation {
  derivedAnswers: Record<string, string>;
  profileBackedFields: {
    questionId: string;
    label: string;
    value: string;
    sourceText: string;
  }[];
}

export function deriveAnswersFromProfileAndVault(
  serviceId: ServiceId,
  profile: CitizenProfile,
  documents: CitizenDocument[]
): ProfilePrefillDerivation {
  const derivedAnswers: Record<string, string> = {};
  const profileBackedFields: ProfilePrefillDerivation['profileBackedFields'] = [];
  const age = calculateAgeFromDob(profile.dateOfBirth);

  const hasValidDoc = (ids: string[]) =>
    documents.some((d) => ids.includes(d.id) && d.status === 'Available' && !isDocumentExpired(d));

  if (serviceId === 'income') {
    const incSrc = profile.incomeSource.toLowerCase();
    if (incSrc.includes('salary') || incSrc.includes('employ')) {
      derivedAnswers.income_source = 'salary';
    } else if (incSrc.includes('agri') || incSrc.includes('farm') || incSrc.includes('land')) {
      derivedAnswers.income_source = 'agriculture';
    } else if (incSrc.includes('business') || incSrc.includes('self')) {
      derivedAnswers.income_source = 'business';
    } else if (incSrc.includes('pension') || incSrc.includes('scholarship') || incSrc.includes('other')) {
      derivedAnswers.income_source = 'pension_other';
    }
    if (derivedAnswers.income_source) {
      profileBackedFields.push({
        questionId: 'income_source',
        label: 'Primary Income Source',
        value: profile.incomeSource,
        sourceText: 'Auto-filled from Citizen Profile',
      });
    }

    if (hasValidDoc(['doc-ration-card', 'doc-aadhaar', 'doc-utility-bill', 'doc-domicile'])) {
      derivedAnswers.residence_proof = 'available';
      profileBackedFields.push({
        questionId: 'residence_proof',
        label: 'Residence Proof',
        value: 'Available in My Documents',
        sourceText: 'Auto-checked from Document Vault',
      });
    }
    if (hasValidDoc(['doc-income-affidavit'])) {
      derivedAnswers.income_affidavit = 'available';
    }
  }

  if (serviceId === 'caste') {
    if (hasValidDoc(['doc-domicile', 'doc-ration-card', 'doc-aadhaar', 'doc-utility-bill'])) {
      derivedAnswers.residence_proof = 'available';
      profileBackedFields.push({
        questionId: 'residence_proof',
        label: 'State Residence Proof',
        value: 'Available in My Documents',
        sourceText: 'Auto-checked from Document Vault',
      });
    }
    if (hasValidDoc(['doc-community-record', 'doc-family-caste-cert'])) {
      derivedAnswers.supporting_evidence = 'available';
    }
  }

  if (serviceId === 'pan') {
    if (age !== null) {
      derivedAnswers.applicant_age = age >= 18 ? 'adult' : 'minor';
      profileBackedFields.push({
        questionId: 'applicant_age',
        label: 'Applicant Age Category',
        value: `${age} years (${age >= 18 ? 'Adult 18+' : 'Minor <18'})`,
        sourceText: 'Calculated from Profile Date of Birth',
      });
    }
    if (hasValidDoc(['doc-birth-cert', 'doc-class10-cert', 'doc-aadhaar'])) {
      derivedAnswers.dob_proof = 'available';
      profileBackedFields.push({
        questionId: 'dob_proof',
        label: 'DOB Proof',
        value: 'Available in My Documents',
        sourceText: 'Auto-checked from Document Vault',
      });
    }
  }

  if (serviceId === 'dl') {
    if (age !== null) {
      if (age >= 40) {
        derivedAnswers.age_bracket = 'age_40_plus';
      } else if (age >= 18) {
        derivedAnswers.age_bracket = 'age_18_39';
      } else if (age >= 16) {
        derivedAnswers.age_bracket = 'age_16_17';
      }
      if (derivedAnswers.age_bracket) {
        profileBackedFields.push({
          questionId: 'age_bracket',
          label: 'Applicant Age Bracket',
          value: `${age} years (calculated from DOB)`,
          sourceText: 'Calculated from Citizen Profile',
        });
      }
    }
    if (hasValidDoc(['doc-aadhaar', 'doc-birth-cert', 'doc-class10-cert']) && hasValidDoc(['doc-aadhaar', 'doc-ration-card', 'doc-utility-bill'])) {
      derivedAnswers.kyc_docs = 'available';
    }
  }

  if (serviceId === 'passport') {
    if (age !== null) {
      derivedAnswers.applicant_category = age >= 18 ? 'adult' : 'minor';
      profileBackedFields.push({
        questionId: 'applicant_category',
        label: 'Applicant Category',
        value: `${age} years (${age >= 18 ? 'Adult 18+' : 'Minor <18'})`,
        sourceText: 'Calculated from Profile Date of Birth',
      });
    }
    const edu = profile.educationLevel.toLowerCase();
    if (edu.includes('graduate') || edu.includes('10th') || edu.includes('12th') || edu.includes('diploma') || edu.includes('post')) {
      derivedAnswers.education_ecr = 'matric_pass';
      profileBackedFields.push({
        questionId: 'education_ecr',
        label: 'Non-ECR Qualification',
        value: `${profile.educationLevel} (Eligible Non-ECR)`,
        sourceText: 'Auto-filled from Profile Education',
      });
    } else if (edu.includes('below') || edu.includes('primary')) {
      derivedAnswers.education_ecr = 'below_10th';
    }
    if (hasValidDoc(['doc-aadhaar', 'doc-utility-bill', 'doc-voter-id', 'doc-ration-card']) && hasValidDoc(['doc-birth-cert', 'doc-class10-cert', 'doc-aadhaar'])) {
      derivedAnswers.docs_ready = 'available';
    }
  }

  return { derivedAnswers, profileBackedFields };
}

export function buildDynamicQuestionsForService(
  serviceId: ServiceId,
  profile: CitizenProfile,
  documents: CitizenDocument[]
): QuestionnaireQuestion[] {
  const service = SERVICES[serviceId];
  const { profileBackedFields } = deriveAnswersFromProfileAndVault(serviceId, profile, documents);
  const backedMap = new Map(profileBackedFields.map((f) => [f.questionId, f]));

  return service.questions.map((step) => {
    const backed = backedMap.get(step.id);
    return {
      step,
      profileAutoFilledLabel: backed?.sourceText,
      profileAutoFilledValue: backed?.value,
      isSkipped: false,
    };
  });
}
