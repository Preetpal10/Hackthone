import { getGroundedKnowledgeBaseEntry } from '../data/knowledgeBase';
import { SERVICES } from '../data/sevapathData';
import { COVERAGE_COMING_SOON_MESSAGE, isSupportedServiceState } from '../data/stateRulesData';
import {
  CitizenDocument,
  CitizenProfile,
  MistakeFinderReport,
  MistakeFinding,
  OverallReadinessStatus,
  ServiceId,
  WarningPriorityLevel,
} from '../types';
import { isDocumentExpired } from './documentService';
import { calculateAgeFromDob, comparePersonNames, evaluateProfileCompleteness } from './profileService';
import { evaluateDocumentsAgainstService } from './rulesEngine';

export function runEarlyMistakeFinder(params: {
  profile: CitizenProfile;
  documents: CitizenDocument[];
  serviceId: ServiceId;
  stateName: string;
  districtName: string;
  answers: Record<string, string>;
  conditionalAnswers: Record<string, string>;
}): MistakeFinderReport {
  const { profile, documents, serviceId, stateName, districtName, answers, conditionalAnswers } = params;

  const criticalIssues: MistakeFinding[] = [];
  const possibleErrors: MistakeFinding[] = [];
  const missingDocuments: MistakeFinding[] = [];
  const confirmationNeeded: MistakeFinding[] = [];
  const passedChecks: MistakeFinding[] = [];

  const age = calculateAgeFromDob(profile.dateOfBirth);
  const completeness = evaluateProfileCompleteness(profile);
  const service = SERVICES[serviceId];
  const isStateSvc = service.category === 'state';
  const isStateSupported = isSupportedServiceState(stateName);

  // ==================================================
  // 1. PROFILE CONSISTENCY CHECKS
  // ==================================================
  if (!profile.fullName.trim()) {
    criticalIssues.push({
      id: 'mf-profile-name-missing',
      bucket: 'critical',
      category: 'Profile Consistency',
      title: 'Applicant Full Name Missing in Citizen Profile',
      description: 'Every government service requires your full legal name matching your primary identity proof.',
      recommendation: 'Complete your Full Name inside My Profile before starting submission.',
      actionTarget: 'profile',
      actionLabel: 'Fix in My Profile',
    });
  } else {
    passedChecks.push({
      id: 'mf-profile-name-present',
      bucket: 'passed',
      category: 'Profile Consistency',
      title: 'Legal Full Name Present',
      description: `Profile name "${profile.fullName}" is recorded for cross-document consistency checks.`,
      recommendation: 'Ensure portals receive exact matching spelling without initials.',
    });
  }

  if (age === null) {
    confirmationNeeded.push({
      id: 'mf-profile-dob-missing',
      bucket: 'confirmation_needed',
      category: 'Profile Consistency',
      title: 'Date of Birth Not Recorded in Profile',
      description: 'Date of Birth is needed to verify Adult vs Minor rules, Driving Licence vehicle age rules, and DOB proof alignment.',
      recommendation: 'Enter your Date of Birth in My Profile so age eligibility checks run accurately.',
      actionTarget: 'profile',
      actionLabel: 'Add DOB in Profile',
    });
  }

  if (!profile.state || !profile.pinCode || !/^\d{6}$/.test(profile.pinCode.trim())) {
    confirmationNeeded.push({
      id: 'mf-profile-pin-missing',
      bucket: 'confirmation_needed',
      category: 'Profile Consistency',
      title: 'Residential PIN Code Missing or Incomplete',
      description: 'A valid 6-digit PIN code helps verify jurisdiction and address matching across documents.',
      recommendation: 'Update your 6-digit PIN code inside My Profile -> Residential Information.',
      actionTarget: 'profile',
      actionLabel: 'Fix Address in Profile',
    });
  }

  if (profile.state && stateName && profile.state !== stateName) {
    possibleErrors.push({
      id: 'mf-state-jurisdiction-mismatch',
      bucket: 'possible_error',
      priorityLevel: 'HIGH',
      category: 'Profile Consistency',
      title: `Potential mismatch detected: Profile State (${profile.state}) vs Application State (${stateName})`,
      description: `Potential mismatch detected: Your Citizen Profile lists residence in ${profile.state}, while this application is configured for ${stateName}. State certificates generally require residence jurisdiction in the applying state.`,
      recommendation: 'Align your application state with your permanent/current residence jurisdiction or verify domicile rules.',
      actionTarget: 'profile',
      actionLabel: 'Review Location in Profile',
    });
  } else if (profile.district && districtName && isStateSupported && profile.district !== districtName) {
    possibleErrors.push({
      id: 'mf-district-jurisdiction-mismatch',
      bucket: 'possible_error',
      priorityLevel: 'HIGH',
      category: 'Profile Consistency',
      title: `Potential mismatch detected: Profile District (${profile.district}) vs Selected District (${districtName})`,
      description: 'Potential mismatch detected: Tehsil revenue verification (Patwari/SDM) and district RTO jurisdiction depend on matching district details.',
      recommendation: 'Update your district in My Profile or select the matching district before filing.',
      actionTarget: 'profile',
      actionLabel: 'Align District',
    });
  }

  if (
    (serviceId === 'caste' || serviceId === 'income') &&
    profile.addressType === 'Current' &&
    !profile.samePermanentAndCurrentAddress
  ) {
    possibleErrors.push({
      id: 'mf-perm-vs-curr-addr',
      bucket: 'possible_error',
      priorityLevel: 'MEDIUM',
      category: 'Profile Consistency',
      title: 'Potential mismatch detected: Current Address Differs from Permanent Address',
      description:
        'Potential mismatch detected: Income and Caste certificates are typically verified under permanent residence / Tehsil jurisdiction. Applying from a temporary current address without permanent proof can cause Patwari objection.',
      recommendation: 'Carry permanent residence/Parivar Register proof from your home Tehsil or confirm jurisdiction rules.',
      actionTarget: 'profile',
      actionLabel: 'Check Address Type',
    });
  }

  if (profile.applyingFor === 'other' && !profile.relationshipWithBeneficiary.trim()) {
    confirmationNeeded.push({
      id: 'mf-beneficiary-relation',
      bucket: 'confirmation_needed',
      category: 'Profile Consistency',
      title: 'Relationship with Beneficiary Not Specified',
      description: 'You indicated applying for someone else, but the relationship with the beneficiary is blank.',
      recommendation: 'Specify relationship (e.g., Parent, Spouse, Guardian) in My Profile.',
      actionTarget: 'profile',
      actionLabel: 'Update Profile',
    });
  }

  if ((serviceId === 'caste' || serviceId === 'passport') && !profile.fatherName.trim()) {
    confirmationNeeded.push({
      id: 'mf-father-name-needed',
      bucket: 'confirmation_needed',
      category: 'Profile Consistency',
      title: "Father's / Parent Name Missing for Certificate / Consular Form",
      description: `${service.name} forms normally require parent particulars for lineage or passport booklet printing.`,
      recommendation: "Add Father's / Mother's name in My Profile for complete pre-checks.",
      actionTarget: 'profile',
      actionLabel: 'Complete Parent Details',
    });
  }

  // ==================================================
  // 2. SERVICE-SPECIFIC ELIGIBILITY & STATE RULES
  // ==================================================
  const knowledgeBaseEntry = getGroundedKnowledgeBaseEntry(serviceId, stateName, districtName);

  if (knowledgeBaseEntry.verificationStatus !== 'Verified') {
    confirmationNeeded.push({
      id: 'mf-state-coming-soon',
      bucket: 'confirmation_needed',
      priorityLevel: knowledgeBaseEntry.verificationStatus === 'Unavailable' ? 'HIGH' : 'MEDIUM',
      category: 'Eligibility & State Rule',
      title: `Requirements ${knowledgeBaseEntry.verificationStatus} for ${stateName}`,
      description: `${COVERAGE_COMING_SOON_MESSAGE} ${knowledgeBaseEntry.verificationNote}`,
      recommendation: 'Verify exact local documents, official portal links, and fee schedules directly with your state department before applying.',
      actionTarget: 'service',
      actionLabel: 'Check State Rules',
    });
  }

  if (serviceId === 'pan') {
    const panType = answers.pan_type || 'fresh_pan';
    const hasExistingPanDoc = documents.some(
      (d) => d.id === 'doc-existing-pan' && d.status === 'Available'
    );
    const hasExistingPanAnswer = conditionalAnswers.existing_pan_check === 'has_existing';

    if ((panType === 'fresh_pan' || panType === 'instant_epan') && (hasExistingPanDoc || hasExistingPanAnswer)) {
      criticalIssues.push({
        id: 'mf-pan-duplicate-violation',
        bucket: 'critical',
        category: 'Eligibility & State Rule',
        title: 'Duplicate PAN Risk Detected (Section 272B Violation)',
        description:
          'You selected Fresh PAN / Instant e-PAN, but your profile/document vault or questionnaire indicates an existing PAN already exists. Holding two PANs is prohibited under Section 272B of the Income Tax Act.',
        recommendation:
          'Switch your PAN service route to "Correction / Update" or "Reprint" instead of applying for a Fresh PAN.',
        actionTarget: 'questionnaire',
        actionLabel: 'Switch to Correction/Reprint',
      });
    }

    if (panType === 'instant_epan' && age !== null && age < 18) {
      criticalIssues.push({
        id: 'mf-pan-minor-epan',
        bucket: 'critical',
        category: 'Eligibility & State Rule',
        title: 'Minor Applicant Cannot Use Instant e-PAN Route',
        description: `Calculated age is ${age} years. Instant e-PAN is strictly for adult individuals; minors must apply via Representative Assessee KYC on Protean / UTIITSL.`,
        recommendation: 'Change PAN service type to Fresh PAN (Form 49A with Representative Assessee KYC).',
        actionTarget: 'questionnaire',
        actionLabel: 'Update PAN Route',
      });
    }

    if (age !== null && age < 18 && answers.applicant_age === 'adult') {
      possibleErrors.push({
        id: 'mf-pan-age-conflict',
        bucket: 'possible_error',
        category: 'Profile Consistency',
        title: 'Age Mismatch Between Profile DOB and Questionnaire Answer',
        description: `Profile Date of Birth shows age ${age} (Minor), but Questionnaire selected Adult (18+).`,
        recommendation: 'Align your Profile Date of Birth and Questionnaire selection.',
        actionTarget: 'questionnaire',
        actionLabel: 'Fix Age Selection',
      });
    }
  }

  if (serviceId === 'dl') {
    const stage = answers.dl_stage || 'learner';
    const vehicle = answers.vehicle_class || 'mcwg_lmv';

    if (age !== null) {
      if (age < 16) {
        criticalIssues.push({
          id: 'mf-dl-under-16',
          bucket: 'critical',
          category: 'Eligibility & State Rule',
          title: 'Applicant Below Minimum Driving Licence Age (16 Years)',
          description: `Calculated age is ${age} years. Minimum legal age is 16 for gearless <=50cc two-wheelers and 18 for geared two-wheelers / LMV.`,
          recommendation: 'Wait until eligible age or verify Date of Birth in My Profile.',
          actionTarget: 'profile',
          actionLabel: 'Check DOB in Profile',
        });
      } else if (age < 18 && vehicle !== 'mcwog') {
        criticalIssues.push({
          id: 'mf-dl-under-18-vehicle',
          bucket: 'critical',
          category: 'Eligibility & State Rule',
          title: 'Minimum Age (18+) Not Met for Selected Vehicle Category',
          description: `Calculated age is ${age} years, which is only eligible for gearless two-wheelers <=50cc with parent consent — not Geared / LMV / Transport.`,
          recommendation: 'Select "Two-Wheeler Without Gear (<=50cc)" in the questionnaire.',
          actionTarget: 'questionnaire',
          actionLabel: 'Change Vehicle Class',
        });
      } else if (age < 20 && vehicle === 'transport') {
        criticalIssues.push({
          id: 'mf-dl-under-20-transport',
          bucket: 'critical',
          category: 'Eligibility & State Rule',
          title: 'Minimum Age (20+) Not Met for Transport Vehicle Licence',
          description: `Calculated age is ${age} years. Transport / Commercial Driving Licences require minimum age 20.`,
          recommendation: 'Select Non-Transport LMV / Two-Wheeler or wait until age 20.',
          actionTarget: 'questionnaire',
          actionLabel: 'Change Vehicle Class',
        });
      }
    }

    if (stage === 'permanent' && conditionalAnswers.ll_status === 'no_or_expired_ll') {
      criticalIssues.push({
        id: 'mf-dl-no-valid-ll',
        bucket: 'critical',
        category: 'Eligibility & State Rule',
        title: 'Permanent DL Blocked Without Valid 30-Day-Old Learner Licence',
        description:
          'Sarathi rules require holding an active Learner Licence for at least 30 days (within 6 months of issue) before applying for Permanent DL.',
        recommendation: 'Switch stage to Learner Licence (LL) first if you do not have an active LL.',
        actionTarget: 'questionnaire',
        actionLabel: 'Update DL Stage',
      });
    }

    if ((age !== null && age >= 40) || vehicle === 'transport') {
      confirmationNeeded.push({
        id: 'mf-dl-form1a-confirm',
        bucket: 'confirmation_needed',
        category: 'Eligibility & State Rule',
        title: 'Form 1A Medical Fitness Certificate Required',
        description:
          'Because the applicant is aged 40+ or applying for a Transport class, Form 1A signed by a registered medical practitioner is mandatory.',
        recommendation: 'Confirm Form 1A medical certificate readiness before booking your RTO slot.',
        actionTarget: 'questionnaire',
        actionLabel: 'Review DL Details',
      });
    }
  }

  if (serviceId === 'passport') {
    const pType = answers.passport_type || 'fresh';
    const appCat = answers.applicant_category || 'adult';

    if (age !== null && age < 18 && appCat === 'adult') {
      possibleErrors.push({
        id: 'mf-psp-minor-conflict',
        bucket: 'possible_error',
        category: 'Profile Consistency',
        title: 'Profile DOB Indicates Minor (<18), While Questionnaire Shows Adult',
        description: `Calculated age from Profile DOB is ${age} years. Minors follow Annexure D guardian rules and 5-year/till-18 validity rules.`,
        recommendation: 'Update applicant category to Minor in the questionnaire or verify your Profile DOB.',
        actionTarget: 'questionnaire',
        actionLabel: 'Fix Category',
      });
    }

    if (pType === 'reissue' && conditionalAnswers.prev_passport === 'not_available') {
      criticalIssues.push({
        id: 'mf-psp-reissue-no-old',
        bucket: 'critical',
        category: 'Document Requirement',
        title: 'Previous Passport Booklet / Loss Police Report Missing for Re-issue',
        description: 'Re-issue cannot proceed at PSK without your old passport booklet (or FIR/police report if lost/damaged).',
        recommendation: 'Mark your existing passport status in My Documents or file a loss police report first.',
        actionTarget: 'documents',
        actionLabel: 'Update in My Documents',
      });
    }
  }

  if (serviceId === 'caste') {
    const category = answers.category_type || 'sc';
    if (category === 'obc_ncl') {
      const hasIncomeCert = documents.some(
        (d) =>
          (d.id === 'doc-existing-income-cert' || d.id === 'doc-income-affidavit') &&
          d.status === 'Available' &&
          !isDocumentExpired(d)
      );
      if (!hasIncomeCert || conditionalAnswers.obc_income === 'needs_income') {
        missingDocuments.push({
          id: 'mf-cst-obc-income-missing',
          bucket: 'missing_document',
          category: 'Document Requirement',
          title: 'OBC Non-Creamy Layer Requires Family Income Proof / Certificate',
          description:
            'OBC Non-Creamy Layer verification requires current family income verification (unlike SC/ST certificates).',
          recommendation: 'Prepare your Income Certificate first or mark it Available in My Documents.',
          actionTarget: 'documents',
          actionLabel: 'Open My Documents',
        });
      }
    }
  }

  // ==================================================
  // 3. DOCUMENT REQUIREMENT CHECKS (VAULT + ANSWERS)
  // ==================================================
  const docChecks = evaluateDocumentsAgainstService(
    serviceId,
    stateName,
    documents,
    answers,
    conditionalAnswers,
    profile
  );

  docChecks.forEach((check) => {
    if (check.satisfied) {
      passedChecks.push({
        id: `mf-doc-pass-${check.requirement.id}`,
        bucket: 'passed',
        category: 'Document Requirement',
        title: `Available in Vault (Self-Reported): ${check.requirement.title}`,
        description: check.explanation,
        recommendation: 'Keep original + self-attested copy ready; final validity is verified by the issuing department.',
      });
      return;
    }

    if (check.status === 'expired') {
      criticalIssues.push({
        id: `mf-doc-expired-${check.requirement.id}`,
        bucket: 'critical',
        category: 'Document Requirement',
        title: `Expired Document Used for ${check.requirement.title}`,
        description: check.explanation,
        recommendation: 'Renew or switch to a valid, non-expired document in My Documents.',
        actionTarget: 'documents',
        actionLabel: 'Fix in My Documents',
      });
    } else if (check.status === 'needs_verification') {
      confirmationNeeded.push({
        id: `mf-doc-verify-${check.requirement.id}`,
        bucket: 'confirmation_needed',
        category: 'Document Requirement',
        title: `Document Needs Verification: ${check.requirement.title}`,
        description: check.explanation,
        recommendation: 'Confirm document validity and update status to Available once verified.',
        actionTarget: 'documents',
        actionLabel: 'Review in My Documents',
      });
    } else if (check.requirement.mandatory) {
      missingDocuments.push({
        id: `mf-doc-missing-${check.requirement.id}`,
        bucket: 'missing_document',
        category: 'Document Requirement',
        title: `Missing Mandatory Document: ${check.requirement.title}`,
        description: check.explanation,
        recommendation: 'Arrange this document or mark it Available in My Documents before submitting.',
        actionTarget: 'documents',
        actionLabel: 'Update in My Documents',
      });
    } else {
      confirmationNeeded.push({
        id: `mf-doc-cond-${check.requirement.id}`,
        bucket: 'confirmation_needed',
        category: 'Document Requirement',
        title: `Conditional Requirement: ${check.requirement.title}`,
        description: check.explanation,
        recommendation: 'Verify if your specific case requires this document and update My Documents.',
        actionTarget: 'documents',
        actionLabel: 'Check My Documents',
      });
    }
  });

  // Check explicit questionnaire missing flags for Income Affidavit if still marked not_available
  if (serviceId === 'income' && answers.income_affidavit === 'not_available') {
    const alreadyLogged = missingDocuments.some((m) => m.id.includes('req-inc-affidavit'));
    if (!alreadyLogged) {
      missingDocuments.push({
        id: 'mf-inc-q-affidavit',
        bucket: 'missing_document',
        category: 'Document Requirement',
        title: 'Income Self-Declaration / Affidavit Not Ready',
        description: 'Questionnaire indicates your family income affidavit is not available yet.',
        recommendation: 'Prepare your income self-declaration covering all known family income sources.',
        actionTarget: 'documents',
        actionLabel: 'Update Document Vault',
      });
    }
  }

  // ==================================================
  // 4. DOCUMENT CONTENT CONSISTENCY CHECKS (PROFILE VS DOCUMENT DETAILS)
  // ==================================================
  const relevantDocIds = new Set(docChecks.flatMap((dc) => dc.requirement.acceptedDocIds));
  const docsWithDetails = documents.filter(
    (d) =>
      d.status === 'Available' &&
      !isDocumentExpired(d) &&
      d.sampleDetails &&
      (relevantDocIds.size === 0 || relevantDocIds.has(d.id) || d.category === 'identity' || d.category === 'address')
  );

  docsWithDetails.forEach((doc) => {
    const details = doc.sampleDetails;
    if (!details) return;

    // Name comparison
    if (details.enteredName && profile.fullName.trim()) {
      const cmp = comparePersonNames(profile.fullName, details.enteredName);
      if (cmp.isMismatch) {
        criticalIssues.push({
          id: `mf-content-name-mismatch-${doc.id}`,
          bucket: 'critical',
          priorityLevel: 'CRITICAL',
          category: 'Document Content',
          title: `Potential mismatch detected: Name on ${doc.name}`,
          description: `Potential mismatch detected: Citizen Profile says "${profile.fullName}", while ${doc.name} shows "${details.enteredName}". Government portals commonly reject applications when names do not match across proofs.`,
          recommendation: 'Update your document details or correct spelling before submitting.',
          actionTarget: 'documents',
          actionLabel: 'Inspect Document Details',
          fieldOrDocRef: doc.name,
        });
      } else if (cmp.isVariationOrAbbreviation) {
        possibleErrors.push({
          id: `mf-content-name-variation-${doc.id}`,
          bucket: 'possible_error',
          priorityLevel: 'HIGH',
          category: 'Document Content',
          title: `Potential mismatch detected: Name variation on ${doc.name} ("${details.enteredName}" vs "${profile.fullName}")`,
          description: `Potential mismatch detected between your Citizen Profile ("${profile.fullName}") and ${doc.name} ("${details.enteredName}"). ${cmp.reason} Government verification officers may raise an objection or delay approval.`,
          recommendation:
            'Confirm whether an alternate document with your full expanded name can be used or rectify the name variation before applying.',
          actionTarget: 'documents',
          actionLabel: 'Review Name on Document',
          fieldOrDocRef: doc.name,
        });
      } else if (cmp.matchesExactly) {
        passedChecks.push({
          id: `mf-content-name-pass-${doc.id}`,
          bucket: 'passed',
          priorityLevel: 'CLEAR',
          category: 'Document Content',
          title: `Exact Name Match on ${doc.name}`,
          description: `Name "${details.enteredName}" matches Citizen Profile "${profile.fullName}".`,
          recommendation: 'No name change needed for this document.',
        });
      }
    }

    // DOB comparison
    if (details.enteredDob && profile.dateOfBirth) {
      if (details.enteredDob !== profile.dateOfBirth) {
        criticalIssues.push({
          id: `mf-content-dob-mismatch-${doc.id}`,
          bucket: 'critical',
          priorityLevel: 'CRITICAL',
          category: 'Document Content',
          title: `Potential mismatch detected: Date of Birth on ${doc.name}`,
          description: `Potential mismatch detected: Citizen Profile DOB (${profile.dateOfBirth}) differs from ${doc.name} DOB (${details.enteredDob}).`,
          recommendation: 'Resolve DOB discrepancy on the document or verify your Citizen Profile DOB.',
          actionTarget: 'profile',
          actionLabel: 'Verify DOB',
        });
      } else {
        passedChecks.push({
          id: `mf-content-dob-pass-${doc.id}`,
          bucket: 'passed',
          priorityLevel: 'CLEAR',
          category: 'Document Content',
          title: `Exact DOB Match on ${doc.name}`,
          description: `Date of birth (${details.enteredDob}) matches Profile.`,
          recommendation: 'Consistent across records.',
        });
      }
    }

    // Address / State / District / PIN comparison
    if (details.enteredState && profile.state && details.enteredState.toLowerCase() !== profile.state.toLowerCase()) {
      possibleErrors.push({
        id: `mf-content-state-mismatch-${doc.id}`,
        bucket: 'possible_error',
        priorityLevel: 'HIGH',
        category: 'Document Content',
        title: `Potential mismatch detected: State on ${doc.name} (${details.enteredState} vs ${profile.state})`,
        description: `Potential mismatch detected: ${doc.name} lists state "${details.enteredState}" while your Citizen Profile lists "${profile.state}".`,
        recommendation: 'Attach address proof matching your applying state or verify domicile rule.',
        actionTarget: 'documents',
        actionLabel: 'Check Document Address',
      });
    }

    if (
      details.enteredDistrict &&
      profile.district &&
      details.enteredDistrict.toLowerCase() !== profile.district.toLowerCase()
    ) {
      possibleErrors.push({
        id: `mf-content-district-mismatch-${doc.id}`,
        bucket: 'possible_error',
        priorityLevel: 'MEDIUM',
        category: 'Document Content',
        title: `Potential mismatch detected: District on ${doc.name} (${details.enteredDistrict} vs ${profile.district})`,
        description: `Potential mismatch detected: ${doc.name} shows district "${details.enteredDistrict}" instead of "${profile.district}".`,
        recommendation: 'Confirm whether local Tehsil/RTO accepts an out-of-district address proof.',
        actionTarget: 'documents',
        actionLabel: 'Update Document Vault',
      });
    }

    if (details.enteredPin && profile.pinCode && details.enteredPin.trim() !== profile.pinCode.trim()) {
      possibleErrors.push({
        id: `mf-content-pin-mismatch-${doc.id}`,
        bucket: 'possible_error',
        priorityLevel: 'MEDIUM',
        category: 'Document Content',
        title: `Potential mismatch detected: PIN code on ${doc.name} (${details.enteredPin} vs ${profile.pinCode})`,
        description: `Potential mismatch detected: Entered PIN code on ${doc.name} differs from your Citizen Profile PIN (${profile.pinCode}).`,
        recommendation: 'Ensure current postal address & PIN code match your portal form.',
        actionTarget: 'profile',
        actionLabel: 'Check PIN in Profile',
      });
    }
  });

  // ==================================================
  // 5. PRIORITY ASSIGNMENT, SCORE & RECOMMENDED ACTIONS
  // ==================================================
  const assignPriority = (finding: MistakeFinding, fallback: WarningPriorityLevel): MistakeFinding => ({
    ...finding,
    priorityLevel: finding.priorityLevel ?? fallback,
  });

  const prioritizedCritical = criticalIssues.map((f) => assignPriority(f, 'CRITICAL'));
  const prioritizedMissing = missingDocuments.map((f) => assignPriority(f, 'HIGH'));
  const prioritizedErrors = possibleErrors.map((f) => assignPriority(f, 'MEDIUM'));
  const prioritizedConfirm = confirmationNeeded.map((f) => assignPriority(f, 'MEDIUM'));
  const prioritizedPassed = passedChecks.map((f) => assignPriority(f, 'CLEAR'));

  const priorityCounts: Record<WarningPriorityLevel, number> = {
    CRITICAL: 0,
    HIGH: 0,
    MEDIUM: 0,
    LOW: 0,
    CLEAR: prioritizedPassed.length,
  };

  [...prioritizedCritical, ...prioritizedMissing, ...prioritizedErrors, ...prioritizedConfirm].forEach((f) => {
    const p = f.priorityLevel || 'MEDIUM';
    priorityCounts[p] = (priorityCounts[p] || 0) + 1;
  });

  const totalWarningsCount =
    priorityCounts.CRITICAL + priorityCounts.HIGH + priorityCounts.MEDIUM + priorityCounts.LOW;

  const penalty =
    prioritizedCritical.length * 25 +
    prioritizedMissing.length * 14 +
    prioritizedErrors.length * 10 +
    prioritizedConfirm.length * 5;
  const baseScore = Math.round(completeness.percentage * 0.35 + 65);
  const readinessScore = Math.max(10, Math.min(100, baseScore - penalty));

  let overallStatus: OverallReadinessStatus = 'Ready to Prepare';
  if (prioritizedCritical.length > 0 || prioritizedMissing.length >= 2) {
    overallStatus = 'Action Required (Critical Issues)';
  } else if (prioritizedMissing.length > 0 || prioritizedErrors.length > 0 || prioritizedConfirm.length > 0) {
    overallStatus = 'Needs Attention';
  }

  const actionMap = new Map<string, MistakeFinderReport['recommendedActions'][number]>();
  [...prioritizedCritical, ...prioritizedMissing, ...prioritizedErrors, ...prioritizedConfirm].forEach((f) => {
    if (f.actionTarget && !actionMap.has(f.actionTarget)) {
      actionMap.set(f.actionTarget, {
        id: `act-${f.actionTarget}`,
        label:
          f.actionTarget === 'profile'
            ? 'Review & Fix Citizen Profile'
            : f.actionTarget === 'documents'
              ? 'Update Document Vault'
              : f.actionTarget === 'questionnaire'
                ? 'Update Service Questionnaire'
                : 'Inspect Service Requirements',
        target: f.actionTarget,
        reason: f.title,
      });
    }
  });

  return {
    generatedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
    serviceId,
    stateName,
    districtName,
    overallStatus,
    readinessScore,
    priorityCounts,
    totalWarningsCount,
    knowledgeBaseEntry,
    criticalIssues: prioritizedCritical,
    possibleErrors: prioritizedErrors,
    missingDocuments: prioritizedMissing,
    confirmationNeeded: prioritizedConfirm,
    passedChecks: prioritizedPassed,
    documentChecks: docChecks,
    recommendedActions: Array.from(actionMap.values()),
  };
}
