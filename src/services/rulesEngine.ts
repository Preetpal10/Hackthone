import { isSupportedServiceState } from '../data/stateRulesData';
import {
  ApplicationReadiness,
  CitizenDocument,
  CitizenProfile,
  DocumentCheckResult,
  ServiceId,
  ServiceRequirement,
} from '../types';
import { isDocumentExpired } from './documentService';
import { calculateAgeFromDob, evaluateProfileCompleteness } from './profileService';

export function getServiceRequirements(
  serviceId: ServiceId,
  stateName: string,
  answers: Record<string, string> = {},
  conditionalAnswers: Record<string, string> = {},
  profile?: CitizenProfile
): ServiceRequirement[] {
  const isStateSupported = isSupportedServiceState(stateName);
  const stateStatus = isStateSupported ? 'Verified' : 'Coverage Coming Soon';
  const calculatedAge = profile ? calculateAgeFromDob(profile.dateOfBirth) : null;

  if (serviceId === 'income') {
    const incomeSource = answers.income_source || profile?.incomeSource?.toLowerCase() || 'salary';
    const purpose = answers.purpose || 'general';
    const reqs: ServiceRequirement[] = [
      {
        id: 'req-inc-residence',
        title: 'Address / Residence Proof in Applying District',
        category: 'address',
        mandatory: true,
        acceptedDocIds: ['doc-ration-card', 'doc-aadhaar', 'doc-utility-bill', 'doc-domicile', 'doc-rent-agreement'],
        verificationStatus: stateStatus,
      },
      {
        id: 'req-inc-affidavit',
        title: 'Income Self-Declaration / Affidavit from Known Sources',
        category: 'income',
        mandatory: true,
        acceptedDocIds: ['doc-income-affidavit'],
        verificationStatus: stateStatus,
      },
      {
        id: 'req-inc-identity',
        title: 'Applicant Photo Identity Proof',
        category: 'identity',
        mandatory: true,
        acceptedDocIds: ['doc-aadhaar', 'doc-voter-id', 'doc-existing-pan', 'doc-existing-passport', 'doc-existing-dl'],
        verificationStatus: stateStatus,
      },
    ];

    if (incomeSource.includes('salary')) {
      reqs.push({
        id: 'req-inc-salary',
        title: 'Salary Slip / Employer Income Proof (Conditional for Salaried)',
        category: 'income',
        mandatory: false,
        acceptedDocIds: ['doc-salary-slip', 'doc-itr'],
        conditionLabel: 'Conditional (Salaried income source)',
        verificationStatus: stateStatus,
      });
    } else if (incomeSource.includes('agri') || incomeSource.includes('land')) {
      reqs.push({
        id: 'req-inc-agri',
        title: 'Agriculture / Land Revenue Record (Where Prescribed)',
        category: 'income',
        mandatory: false,
        acceptedDocIds: ['doc-agri-record'],
        conditionLabel: 'Conditional (Agricultural income)',
        verificationStatus: stateStatus,
      });
    } else if (incomeSource.includes('business') || incomeSource.includes('self')) {
      reqs.push({
        id: 'req-inc-itr',
        title: 'Business Income Statement / ITR (Where Prescribed)',
        category: 'income',
        mandatory: false,
        acceptedDocIds: ['doc-itr'],
        conditionLabel: 'Conditional (Business / Self-Employed)',
        verificationStatus: stateStatus,
      });
    }

    if (purpose === 'ews') {
      reqs.push({
        id: 'req-inc-ews',
        title: 'EWS Asset & Land Limit Declaration',
        category: 'income',
        mandatory: false,
        acceptedDocIds: ['doc-agri-record', 'doc-income-affidavit'],
        conditionLabel: 'Conditional (EWS purpose)',
        verificationStatus: stateStatus,
      });
    }

    return reqs;
  }

  if (serviceId === 'caste') {
    const category = answers.category_type || 'sc';
    const reqs: ServiceRequirement[] = [
      {
        id: 'req-cst-residence',
        title: 'Permanent Residence / Domicile Proof in Applying State',
        category: 'address',
        mandatory: true,
        acceptedDocIds: ['doc-domicile', 'doc-ration-card', 'doc-aadhaar', 'doc-utility-bill'],
        verificationStatus: stateStatus,
      },
      {
        id: 'req-cst-identity',
        title: 'Applicant Identity Proof',
        category: 'identity',
        mandatory: true,
        acceptedDocIds: ['doc-aadhaar', 'doc-voter-id', 'doc-class10-cert'],
        verificationStatus: stateStatus,
      },
      {
        id: 'req-cst-lineage',
        title:
          category === 'sc'
            ? 'SC Supporting Community / Parivar Register / Lineage Record'
            : category === 'st'
              ? 'ST Supporting Community / Notified Area / Lineage Record'
              : 'OBC Community / Parivar Register Supporting Proof',
        category: 'caste',
        mandatory: true,
        acceptedDocIds: ['doc-community-record', 'doc-family-caste-cert', 'doc-ration-card'],
        verificationStatus: stateStatus,
      },
    ];

    if (category === 'obc_ncl') {
      reqs.push({
        id: 'req-cst-obc-income',
        title: 'Income Certificate / Non-Creamy Layer Income Proof (OBC Only)',
        category: 'income',
        mandatory: true,
        acceptedDocIds: ['doc-existing-income-cert', 'doc-income-affidavit', 'doc-salary-slip', 'doc-itr'],
        conditionLabel: 'Required for OBC Non-Creamy Layer',
        verificationStatus: stateStatus,
      });
    }

    return reqs;
  }

  if (serviceId === 'pan') {
    const panType = answers.pan_type || 'fresh_pan';
    const reqs: ServiceRequirement[] = [
      {
        id: 'req-pan-identity',
        title:
          panType === 'instant_epan'
            ? 'Aadhaar Card with Active Mobile OTP'
            : 'Proof of Identity & Address (Aadhaar / Voter ID / Passport)',
        category: 'identity',
        mandatory: true,
        acceptedDocIds:
          panType === 'instant_epan'
            ? ['doc-aadhaar']
            : ['doc-aadhaar', 'doc-voter-id', 'doc-existing-passport', 'doc-existing-dl'],
        verificationStatus: 'Verified',
      },
      {
        id: 'req-pan-dob',
        title: 'Date of Birth Proof (Birth Certificate / Class 10th / Aadhaar)',
        category: 'dob',
        mandatory: true,
        acceptedDocIds: ['doc-birth-cert', 'doc-class10-cert', 'doc-aadhaar', 'doc-existing-passport'],
        verificationStatus: 'Verified',
      },
    ];

    if (panType === 'correction' || panType === 'reprint') {
      reqs.push({
        id: 'req-pan-existing',
        title: 'Existing PAN Status / Reference Confirmation',
        category: 'identity',
        mandatory: true,
        acceptedDocIds: ['doc-existing-pan'],
        conditionLabel: 'Required for PAN Correction / Reprint',
        verificationStatus: 'Verified',
      });
    }

    return reqs;
  }

  if (serviceId === 'dl') {
    const stage = answers.dl_stage || 'learner';
    const vehicle = answers.vehicle_class || 'mcwg_lmv';
    const is40Plus =
      answers.age_bracket === 'age_40_plus' || (calculatedAge !== null && calculatedAge >= 40);

    const reqs: ServiceRequirement[] = [
      {
        id: 'req-dl-age',
        title: 'Age / Date of Birth Proof',
        category: 'dob',
        mandatory: true,
        acceptedDocIds: ['doc-birth-cert', 'doc-class10-cert', 'doc-school-leaving', 'doc-existing-passport', 'doc-aadhaar'],
        verificationStatus: 'Verified',
      },
      {
        id: 'req-dl-address',
        title: 'Present Address Proof',
        category: 'address',
        mandatory: true,
        acceptedDocIds: ['doc-aadhaar', 'doc-voter-id', 'doc-ration-card', 'doc-utility-bill', 'doc-rent-agreement', 'doc-existing-passport'],
        verificationStatus: 'Verified',
      },
    ];

    if (stage === 'permanent' || stage === 'renewal' || stage === 'duplicate') {
      reqs.push({
        id: 'req-dl-existing-ll',
        title:
          stage === 'permanent'
            ? 'Valid Learner Licence (Held 30+ Days, Within 6 Months)'
            : 'Existing / Expired Driving Licence Details',
        category: 'identity',
        mandatory: true,
        acceptedDocIds: ['doc-existing-dl'],
        conditionLabel: `Required for ${stage === 'permanent' ? 'Permanent DL' : stage}`,
        verificationStatus: 'Verified',
      });
    }

    if (is40Plus || vehicle === 'transport') {
      reqs.push({
        id: 'req-dl-form1a',
        title: 'Form 1A Medical Certificate (Registered Medical Practitioner)',
        category: 'form',
        mandatory: true,
        acceptedDocIds: [],
        conditionLabel: is40Plus ? 'Age 40+ rule' : 'Transport vehicle category',
        verificationStatus: 'Verified',
      });
    }

    return reqs;
  }

  // Passport
  const pType = answers.passport_type || 'fresh';
  const isMinor =
    answers.applicant_category === 'minor' || (calculatedAge !== null && calculatedAge < 18);

  const reqs: ServiceRequirement[] = [
    {
      id: 'req-psp-address',
      title: 'Present Residential Address Proof',
      category: 'address',
      mandatory: true,
      acceptedDocIds: ['doc-aadhaar', 'doc-utility-bill', 'doc-voter-id', 'doc-ration-card', 'doc-rent-agreement'],
      verificationStatus: 'Verified',
    },
    {
      id: 'req-psp-dob',
      title: 'Date of Birth Proof',
      category: 'dob',
      mandatory: true,
      acceptedDocIds: ['doc-birth-cert', 'doc-class10-cert', 'doc-school-leaving', 'doc-aadhaar'],
      verificationStatus: 'Verified',
    },
    {
      id: 'req-psp-ecr',
      title: 'Non-ECR Qualification Proof (Class 10th Certificate / Higher Degree)',
      category: 'dob',
      mandatory: false,
      acceptedDocIds: ['doc-class10-cert'],
      conditionLabel: 'Determines Non-ECR vs ECR',
      verificationStatus: 'Verified',
    },
  ];

  if (pType === 'reissue') {
    reqs.push({
      id: 'req-psp-prev',
      title: 'Previous Passport Booklet (or Police FIR if Lost/Damaged)',
      category: 'identity',
      mandatory: true,
      acceptedDocIds: ['doc-existing-passport'],
      conditionLabel: 'Mandatory for Re-issue',
      verificationStatus: 'Verified',
    });
  }

  if (isMinor) {
    reqs.push({
      id: 'req-psp-minor',
      title: 'Minor Annexure D Consent & Parent Identity/Passport Proof',
      category: 'form',
      mandatory: true,
      acceptedDocIds: [],
      conditionLabel: 'Applicant below 18 years',
      verificationStatus: 'Verified',
    });
  }

  if (answers.scheme_speed === 'tatkaal' && conditionalAnswers.tatkaal_ready === 'unsure') {
    reqs.push({
      id: 'req-psp-tatkaal',
      title: 'Prescribed Tatkaal Verification Documents (per passportindia.gov.in)',
      category: 'identity',
      mandatory: false,
      acceptedDocIds: ['doc-aadhaar', 'doc-existing-pan', 'doc-voter-id', 'doc-birth-cert'],
      conditionLabel: 'Tatkaal verification check',
      verificationStatus: 'Dynamic',
    });
  }

  return reqs;
}

export function evaluateDocumentsAgainstService(
  serviceId: ServiceId,
  stateName: string,
  documents: CitizenDocument[],
  answers: Record<string, string> = {},
  conditionalAnswers: Record<string, string> = {},
  profile?: CitizenProfile
): DocumentCheckResult[] {
  const requirements = getServiceRequirements(serviceId, stateName, answers, conditionalAnswers, profile);

  return requirements.map((req) => {
    if (req.acceptedDocIds.length === 0) {
      // Special forms (Form 1A, Annexure D) checked via questionnaire flags
      const formReady =
        (req.id === 'req-dl-form1a' && answers.form1a_ready === 'available') ||
        (req.id === 'req-psp-minor' && answers.minor_consent_ready === 'available');
      return {
        requirement: req,
        satisfied: formReady,
        status: formReady ? 'satisfied' : 'conditional_pending',
        matchedDocuments: [],
        explanation: formReady
          ? 'Confirmed ready in questionnaire.'
          : `${req.conditionLabel || 'Prescribed declaration'} must be prepared before portal booking/submission.`,
      };
    }

    const candidates = documents.filter((d) => req.acceptedDocIds.includes(d.id));
    const validAvailable = candidates.filter((d) => d.status === 'Available' && !isDocumentExpired(d));
    const expiredDocs = candidates.filter((d) => isDocumentExpired(d));
    const needsVerification = candidates.filter((d) => d.status === 'Needs Verification');

    if (validAvailable.length > 0) {
      return {
        requirement: req,
        satisfied: true,
        status: 'satisfied',
        matchedDocuments: validAvailable,
        explanation: `Satisfied by: ${validAvailable.map((d) => d.name).join(', ')}.`,
      };
    }

    if (expiredDocs.length > 0) {
      return {
        requirement: req,
        satisfied: false,
        status: 'expired',
        matchedDocuments: expiredDocs,
        explanation: `Matched document (${expiredDocs.map((d) => d.name).join(', ')}) is marked Expired or past validity date.`,
      };
    }

    if (needsVerification.length > 0) {
      return {
        requirement: req,
        satisfied: false,
        status: 'needs_verification',
        matchedDocuments: needsVerification,
        explanation: `${needsVerification.map((d) => d.name).join(', ')} marked Needs Verification.`,
      };
    }

    return {
      requirement: req,
      satisfied: false,
      status: 'missing',
      matchedDocuments: candidates,
      explanation: `No accepted ${req.category} proof is currently marked Available in My Documents.`,
    };
  });
}

export function estimateServiceReadiness(
  serviceId: ServiceId,
  profile: CitizenProfile,
  documents: CitizenDocument[],
  answers: Record<string, string> = {},
  conditionalAnswers: Record<string, string> = {}
): ApplicationReadiness {
  const isStateSvc = serviceId === 'income' || serviceId === 'caste';
  if (isStateSvc && !isSupportedServiceState(profile.state)) {
    return {
      serviceId,
      estimatedScore: 0,
      label: 'Coverage Coming Soon',
      readyItems: 0,
      totalItems: 0,
      missingSummary: ['Coverage Coming Soon – Requirements are being verified.'],
    };
  }

  const profileCheck = evaluateProfileCompleteness(profile);
  const docChecks = evaluateDocumentsAgainstService(
    serviceId,
    profile.state,
    documents,
    answers,
    conditionalAnswers,
    profile
  );

  const docReadyCount = docChecks.filter((d) => d.satisfied).length;
  const totalDocChecks = docChecks.length;
  const docPct = totalDocChecks > 0 ? (docReadyCount / totalDocChecks) * 100 : 100;
  const score = Math.round(profileCheck.percentage * 0.4 + docPct * 0.6);

  const missingSummary: string[] = [];
  if (profileCheck.missingCoreFields.length > 0) {
    missingSummary.push(`Profile missing: ${profileCheck.missingCoreFields.slice(0, 2).map((m) => m.label).join(', ')}`);
  }
  docChecks
    .filter((d) => !d.satisfied)
    .slice(0, 2)
    .forEach((d) => missingSummary.push(d.requirement.title));

  return {
    serviceId,
    estimatedScore: score,
    label: score >= 75 ? 'High Readiness' : score >= 45 ? 'Moderate Readiness' : 'Needs Preparation',
    readyItems: docReadyCount,
    totalItems: totalDocChecks,
    missingSummary,
  };
}
