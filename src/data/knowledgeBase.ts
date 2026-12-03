import type {
  DistrictInfo,
  KnowledgeBaseEntry,
  KnowledgeVerificationStatus,
  ServiceId,
} from '../types.ts';
import {
  COVERAGE_COMING_SOON_MESSAGE,
  DELHI_DISTRICTS,
  HARYANA_DISTRICTS,
  isSupportedServiceState,
  PUNJAB_DISTRICTS,
  STATE_SERVICE_RULES,
  type SupportedStateName,
} from './stateRulesData.ts';

export const KNOWLEDGE_BASE_LAST_VERIFIED_DATE = '2026-12-02';

export const KB_OFFICIAL_PORTALS = {
  himseva: 'https://himseva.hp.gov.in/',
  hpTransport: 'https://himachal.nic.in/transport/',
  sewaPunjab: 'https://esewa.punjab.gov.in/',
  saralHaryana: 'https://saralharyana.gov.in/',
  edistrictDelhi: 'https://edistrict.delhigovt.nic.in/',
  sarathi: 'https://sarathi.parivahan.gov.in/',
  incomeTax: 'https://www.incometax.gov.in/',
  passportSeva: 'https://www.passportindia.gov.in/',
} as const;

interface KbDistrictSummary {
  name: string;
  rto: string;
  tehsil: string;
  passportCenter: string;
}

const HP_KB_DISTRICTS: KbDistrictSummary[] = [
  { name: 'Bilaspur', rto: 'HP-24 (RLA Bilaspur)', tehsil: 'Tehsildar / Naib Tehsildar (Bilaspur District)', passportCenter: 'RPO Shimla (PSK Shimla / POPSK Hamirpur)' },
  { name: 'Chamba', rto: 'HP-48 (RLA Chamba)', tehsil: 'Tehsildar / Naib Tehsildar (Chamba District)', passportCenter: 'RPO Shimla (PSK Shimla / POPSK Palampur)' },
  { name: 'Hamirpur', rto: 'HP-22 (RLA Hamirpur)', tehsil: 'Tehsildar / Naib Tehsildar (Hamirpur District)', passportCenter: 'RPO Shimla (POPSK Hamirpur / PSK Shimla)' },
  { name: 'Kangra', rto: 'HP-39 / HP-40 (RTO / RLA Kangra)', tehsil: 'Tehsildar / Naib Tehsildar (Kangra District)', passportCenter: 'RPO Shimla (POPSK Palampur / PSK Shimla)' },
  { name: 'Kinnaur', rto: 'HP-25 (RLA Kinnaur)', tehsil: 'Tehsildar / Naib Tehsildar (Kinnaur District)', passportCenter: 'RPO Shimla (PSK Shimla)' },
  { name: 'Kullu', rto: 'HP-34 (RLA Kullu)', tehsil: 'Tehsildar / Naib Tehsildar (Kullu District)', passportCenter: 'RPO Shimla (PSK Shimla / POPSK Palampur)' },
  { name: 'Lahaul and Spiti', rto: 'HP-42 (RLA Lahaul & Spiti)', tehsil: 'Tehsildar / Naib Tehsildar (Keylong / Kaza)', passportCenter: 'RPO Shimla (PSK Shimla / POPSK Palampur)' },
  { name: 'Mandi', rto: 'HP-33 (RTO / RLA Mandi)', tehsil: 'Tehsildar / Naib Tehsildar (Mandi District)', passportCenter: 'RPO Shimla (PSK Shimla / POPSK Palampur)' },
  { name: 'Shimla', rto: 'HP-03 / HP-51 / HP-52 (RTO / RLA Shimla)', tehsil: 'Tehsildar / Naib Tehsildar (Shimla District)', passportCenter: 'RPO Shimla (PSK Shimla, Panthaghati)' },
  { name: 'Sirmaur', rto: 'HP-18 (RLA Nahan / Sirmaur)', tehsil: 'Tehsildar / Naib Tehsildar (Sirmaur District)', passportCenter: 'RPO Shimla (PSK Shimla)' },
  { name: 'Solan', rto: 'HP-14 (RLA Solan)', tehsil: 'Tehsildar / Naib Tehsildar (Solan District)', passportCenter: 'RPO Shimla (PSK Shimla)' },
  { name: 'Una', rto: 'HP-20 (RLA Una)', tehsil: 'Tehsildar / Naib Tehsildar (Una District)', passportCenter: 'RPO Shimla (POPSK Hamirpur / PSK Shimla)' },
];

function findDistrictSummary(stateName: string, districtName?: string): KbDistrictSummary | undefined {
  if (!districtName) return undefined;
  const clean = districtName.trim().toLowerCase();
  let pool: { name: string; rto: string; tehsil: string; passportCenter: string }[] = [];
  if (stateName === 'Himachal Pradesh') {
    pool = HP_KB_DISTRICTS;
  } else if (stateName === 'Punjab') {
    pool = PUNJAB_DISTRICTS as DistrictInfo[];
  } else if (stateName === 'Haryana') {
    pool = HARYANA_DISTRICTS as DistrictInfo[];
  } else if (stateName === 'Delhi (NCT)') {
    pool = DELHI_DISTRICTS as DistrictInfo[];
  }
  return pool.find((d) => d.name.toLowerCase() === clean);
}

export function checkKnowledgeVerificationCurrency(
  lastVerifiedDate: string,
  baseStatus: KnowledgeVerificationStatus
): KnowledgeVerificationStatus {
  if (baseStatus !== 'Verified') {
    return baseStatus;
  }
  const parsed = Date.parse(`${lastVerifiedDate}T00:00:00Z`);
  if (Number.isNaN(parsed)) {
    return 'Pending Verification';
  }
  const ageDays = (Date.now() - parsed) / (1000 * 60 * 60 * 24);
  if (ageDays > 365) {
    return 'Potentially Outdated';
  }
  return 'Verified';
}

export function getGroundedKnowledgeBaseEntry(
  serviceId: ServiceId,
  stateName: string,
  districtName?: string
): KnowledgeBaseEntry {
  const cleanState = stateName?.trim() || 'Himachal Pradesh';
  const cleanDistrict = districtName?.trim() || 'District Jurisdiction';
  const isSupported = isSupportedServiceState(cleanState);
  const stateRule = isSupported ? STATE_SERVICE_RULES[cleanState as SupportedStateName] : undefined;
  const dist = findDistrictSummary(cleanState, cleanDistrict);

  if (serviceId === 'income') {
    if (!isSupported || !stateRule) {
      return {
        id: `kb-income-${cleanState.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        serviceId: 'income',
        serviceName: 'Income Certificate',
        category: 'state',
        state: cleanState,
        district: cleanDistrict,
        issuingAuthority: `${cleanState} Revenue Department (Tehsildar / SDM — Verification Pending)`,
        eligibilityRequirements: [
          `State-specific eligibility and revenue rules for ${cleanState} are currently unavailable in SEVAPATH.`,
          'Generally issued to residents within the local Tehsil / Revenue jurisdiction for official schemes, scholarships, or concessions.',
        ],
        requiredDocuments: [
          {
            name: 'District Residence & Identity Proof (Verify accepted list on official state portal)',
            notes: 'Confirm exact accepted state document rules directly with the state revenue portal.',
          },
          {
            name: 'Family Income Self-Declaration / Affidavit (Format varies by state)',
            notes: 'Do not assume stamp-paper value without checking official state guidance.',
          },
        ],
        conditionalDocuments: [
          {
            condition: 'Salaried, Pension, Business, or Agricultural income / EWS purpose',
            document: 'Supporting occupation income evidence or EWS asset verification (if prescribed by state)',
            notes: 'Pending verification for this state.',
          },
        ],
        applicationProcedure: [
          `Confirm official citizen portal URL and district revenue rules for ${cleanState}.`,
          'Submit application online or through an authorized state Citizen Service Centre.',
          'Complete local revenue verification and download approved certificate.',
        ],
        fees: 'Unavailable in SEVAPATH for this state — check official state portal.',
        processingTime: 'Unavailable in SEVAPATH for this state — confirm on official state portal.',
        officialSources: [],
        lastVerifiedDate: KNOWLEDGE_BASE_LAST_VERIFIED_DATE,
        verificationStatus: 'Unavailable',
        verificationNote: `${COVERAGE_COMING_SOON_MESSAGE} Official state/district requirements for Income Certificate in ${cleanState} have not been verified in SEVAPATH yet.`,
      };
    }

    const isHaryana = cleanState === 'Haryana';
    const isHP = cleanState === 'Himachal Pradesh';
    return {
      id: `kb-income-${cleanState.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      serviceId: 'income',
      serviceName: 'Income Certificate',
      category: 'state',
      state: cleanState,
      district: dist?.name || cleanDistrict,
      issuingAuthority: dist?.tehsil || stateRule.issuingAuthority,
      eligibilityRequirements: [
        `Applicant/family must reside within the applying district jurisdiction in ${cleanState} (${dist?.name || cleanDistrict}).`,
        'Annual family income must be declared accurately from all known household sources.',
        isHaryana
          ? 'Haryana Income Certificate workflows integrate Parivar Pehchan Patra (PPP / Family ID) income verification where applicable.'
          : 'Subject to local Patwari / Revenue / Municipal field verification before Tehsildar or SDM approval.',
      ],
      requiredDocuments: [
        {
          name: `Valid Residence Proof in ${dist?.name || cleanDistrict}, ${cleanState}`,
          notes: 'Ration Card, Aadhaar, Voter ID, utility bill, or Bonafide/Domicile proof.',
        },
        {
          name: 'Self-Declaration / Affidavit of Annual Family Income from All Known Sources',
          notes: 'Do not assume unverified stamp-paper denominations; follow portal template/norm.',
        },
        {
          name: 'Applicant Photo Identity Proof',
          notes: 'Aadhaar, Voter ID, PAN, or Passport matching applicant name.',
        },
      ],
      conditionalDocuments: [
        {
          condition: 'Salaried household member',
          document: 'Salary Slip / Form 16 / Employer Income Certificate',
          notes: 'Required where prescribed for salaried income verification.',
        },
        {
          condition: 'Agricultural / Land income',
          document: 'Land / Patwari Revenue Record (Jamabandi / Khasra where applicable)',
          notes: 'Required when household income includes agriculture/horticulture.',
        },
        {
          condition: 'Self-employed / Business income',
          document: 'Income Tax Return (ITR) / Financial Statement',
          notes: 'Supporting proof if assessed for income tax or business trade.',
        },
        {
          condition: 'Scholarship / Educational Fee Concession',
          document: 'Confirm whether student name or parent/guardian income certificate is specified by the scholarship scheme',
          notes: 'Verify name alignment between school/college form and Income Certificate.',
        },
        {
          condition: 'EWS Purpose',
          document: 'Separate EWS asset & land threshold verification',
          notes: 'Standard Income Certificate does not automatically verify EWS asset criteria.',
        },
      ],
      applicationProcedure: [
        `Prepare residence proof, income self-declaration, and applicable occupation records for ${dist?.name || cleanDistrict}.`,
        `Apply online via ${stateRule.portalName} (${stateRule.portalUrl}) or an authorized facilitation kiosk.`,
        isHP
          ? 'Application routes to Patwari / Gram Panchayat or Municipal Ward for field verification, followed by Tehsildar / Naib Tehsildar digital approval.'
          : `Application undergoes local revenue / PPP / SDM verification under ${stateRule.issuingAuthority}.`,
        `Download the digitally signed Income Certificate directly from ${stateRule.portalName}.`,
      ],
      fees: stateRule.feeNote,
      processingTime: stateRule.timelineNote,
      officialSources: [{ label: stateRule.portalName, url: stateRule.portalUrl }],
      lastVerifiedDate: KNOWLEDGE_BASE_LAST_VERIFIED_DATE,
      verificationStatus: checkKnowledgeVerificationCurrency(
        KNOWLEDGE_BASE_LAST_VERIFIED_DATE,
        'Verified'
      ),
      verificationNote: `Verified guidance for ${dist?.name || cleanDistrict}, ${cleanState} via ${stateRule.portalName}.`,
    };
  }

  if (serviceId === 'caste') {
    if (!isSupported || !stateRule) {
      return {
        id: `kb-caste-${cleanState.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        serviceId: 'caste',
        serviceName: 'Caste Certificate (SC / ST / OBC)',
        category: 'state',
        state: cleanState,
        district: cleanDistrict,
        issuingAuthority: `${cleanState} Revenue / Social Justice Department (Verification Pending)`,
        eligibilityRequirements: [
          `State-specific caste notification lists and evidentiary rules for ${cleanState} are currently unavailable in SEVAPATH.`,
          'SC, ST, and OBC certificates follow separate category-specific rules and state notified caste lists.',
        ],
        requiredDocuments: [
          {
            name: 'Permanent Residence / Domicile Proof in Applying State',
            notes: 'Verify state domicile continuity rules directly on the official state portal.',
          },
          {
            name: 'Category-Specific Community / Lineage Supporting Evidence',
            notes: 'Requirements vary by state and category (SC, ST, or OBC/BC).',
          },
        ],
        conditionalDocuments: [
          {
            condition: 'OBC / BC Non-Creamy Layer (NCL) applications',
            document: 'Family Income Certificate / Income Proof',
            notes: 'OBC Non-Creamy Layer rules do not apply to SC or ST workflows.',
          },
        ],
        applicationProcedure: [
          `Verify accepted documents and notified category format (State vs Central) on ${cleanState}'s official e-District / Citizen portal.`,
          'Submit application with residence and lineage records and track Tehsil / SDM verification.',
        ],
        fees: 'Unavailable in SEVAPATH for this state — check official state portal.',
        processingTime: 'Unavailable in SEVAPATH for this state — confirm on official state portal.',
        officialSources: [],
        lastVerifiedDate: KNOWLEDGE_BASE_LAST_VERIFIED_DATE,
        verificationStatus: 'Unavailable',
        verificationNote: `${COVERAGE_COMING_SOON_MESSAGE} Official state/district requirements for Caste Certificate in ${cleanState} have not been verified in SEVAPATH yet.`,
      };
    }

    return {
      id: `kb-caste-${cleanState.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      serviceId: 'caste',
      serviceName: 'Caste Certificate (SC / ST / OBC)',
      category: 'state',
      state: cleanState,
      district: dist?.name || cleanDistrict,
      issuingAuthority: dist?.tehsil || stateRule.issuingAuthority,
      eligibilityRequirements: [
        `Applicant must belong to an officially notified SC, ST, or OBC/BC category in ${cleanState}.`,
        'SC, ST, and OBC workflows follow separate evidentiary tracks — OBC Non-Creamy Layer income rules are NOT imposed on SC/ST applications.',
        'Specify State vs Central Government certificate format based on admission or employment requirement.',
      ],
      requiredDocuments: [
        {
          name: `Permanent Residence / Domicile Proof in ${cleanState}`,
          notes: 'Domicile/Bonafide proof, Ration Card, Aadhaar, or Voter ID.',
        },
        {
          name: 'Applicant Photo Identity Proof',
          notes: 'Aadhaar, Voter ID, or School/Class 10th Certificate.',
        },
        {
          name: 'Category-Specific Lineage / Community / Parivar Register Proof',
          notes: 'Existing family caste record, Parivar Register extract, or Panchayat/community verification.',
        },
      ],
      conditionalDocuments: [
        {
          condition: 'OBC / BC (Non-Creamy Layer) applicant ONLY',
          document: 'Valid Family Income Certificate / Income Verification Proof',
          notes: 'Required for OBC Non-Creamy Layer status; do not mix into SC/ST requirements.',
        },
        {
          condition: 'Central Government admissions / jobs',
          document: 'Confirm Central Government caste certificate format selection at submission',
          notes: 'Central schemes often mandate Central-prescribed certificate wording.',
        },
      ],
      applicationProcedure: [
        `Select exact category workflow (SC, ST, or OBC/BC) on ${stateRule.portalName} (${stateRule.portalUrl}).`,
        'Upload permanent residence proof, lineage/community record, and (for OBC NCL only) Income Certificate.',
        `Application undergoes Patwari / local revenue / Panchayat scrutiny in ${dist?.name || cleanDistrict}.`,
        `Download digitally signed certificate after approval by ${dist?.tehsil || stateRule.issuingAuthority}.`,
      ],
      fees: stateRule.feeNote,
      processingTime: stateRule.timelineNote,
      officialSources: [{ label: stateRule.portalName, url: stateRule.portalUrl }],
      lastVerifiedDate: KNOWLEDGE_BASE_LAST_VERIFIED_DATE,
      verificationStatus: checkKnowledgeVerificationCurrency(
        KNOWLEDGE_BASE_LAST_VERIFIED_DATE,
        'Verified'
      ),
      verificationNote: `Verified guidance for ${dist?.name || cleanDistrict}, ${cleanState} via ${stateRule.portalName}.`,
    };
  }

  if (serviceId === 'pan') {
    return {
      id: `kb-pan-all-india`,
      serviceId: 'pan',
      serviceName: 'PAN Card',
      category: 'central',
      state: cleanState,
      district: dist?.name || cleanDistrict,
      issuingAuthority: 'Income Tax Department (incometax.gov.in / Protean / UTIITSL)',
      eligibilityRequirements: [
        'Central Tax Service applicable across all Indian States & Union Territories.',
        'Holding more than one PAN is strictly prohibited under Section 272B of the Income Tax Act — use Correction or Reprint if a PAN already exists.',
        'Instant e-PAN on incometax.gov.in is strictly for adult individuals with no existing PAN and an active Aadhaar-linked mobile OTP.',
        'Minors (under 18) must apply via Form 49A with Representative Assessee KYC on Protean or UTIITSL.',
      ],
      requiredDocuments: [
        {
          name: 'Proof of Identity & Address',
          notes: 'Aadhaar (with active OTP for paperless e-KYC / Instant e-PAN), Voter ID, Passport, or Driving Licence.',
        },
        {
          name: 'Proof of Date of Birth',
          notes: 'Birth Certificate, Class 10th Matriculation Certificate, Aadhaar, or Passport.',
        },
      ],
      conditionalDocuments: [
        {
          condition: 'PAN Correction / Update or Reprint',
          document: 'Existing PAN details + supporting proof for any requested name/DOB/photo correction',
          notes: 'Do not apply for a Fresh PAN if an active PAN already exists.',
        },
        {
          condition: 'Minor applicant (under 18 years)',
          document: 'Representative Assessee (Parent/Guardian) Identity & Address KYC',
          notes: 'Minors are ineligible for paperless Instant e-PAN.',
        },
      ],
      applicationProcedure: [
        'Confirm you do not already hold an allotted PAN (otherwise select Correction or Reprint).',
        'For eligible first-time adult Aadhaar-OTP applicants: use free Instant e-PAN on incometax.gov.in.',
        'For Form 49A, Minors, Corrections, or Reprints: submit through authorized Protean or UTIITSL portals linked from incometax.gov.in.',
        'Verify character-by-character name and Date of Birth alignment across proofs before paying portal fee.',
      ],
      fees: 'Instant e-PAN on incometax.gov.in is free for eligible Aadhaar-OTP users; Protean/UTIITSL fees vary by New/Correction/Reprint and dispatch address — confirm on official portal.',
      processingTime: 'Variable — Instant e-PAN e-KYC vs standard physical verification; check portal status.',
      officialSources: [
        { label: 'Income Tax e-Filing Portal', url: KB_OFFICIAL_PORTALS.incomeTax },
      ],
      lastVerifiedDate: KNOWLEDGE_BASE_LAST_VERIFIED_DATE,
      verificationStatus: checkKnowledgeVerificationCurrency(
        KNOWLEDGE_BASE_LAST_VERIFIED_DATE,
        'Verified'
      ),
      verificationNote: 'Verified Central Income Tax Department PAN guidance applicable nationwide.',
    };
  }

  if (serviceId === 'dl') {
    const isHP = cleanState === 'Himachal Pradesh';
    const rtoLabel = dist?.rto || `District RTO / RLA (${cleanState})`;
    const sources: { label: string; url: string }[] = [
      { label: 'Parivahan Sarathi', url: KB_OFFICIAL_PORTALS.sarathi },
    ];
    if (isHP) {
      sources.push({ label: 'HP Transport Department', url: KB_OFFICIAL_PORTALS.hpTransport });
    } else if (stateRule) {
      sources.push({ label: stateRule.portalName, url: stateRule.portalUrl });
    }

    return {
      id: `kb-dl-${cleanState.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      serviceId: 'dl',
      serviceName: 'Driving Licence',
      category: 'central',
      state: cleanState,
      district: dist?.name || cleanDistrict,
      issuingAuthority: `${rtoLabel} via Parivahan Sarathi`,
      eligibilityRequirements: [
        'Age eligibility: 16+ for gearless <=50cc two-wheelers (guardian consent required), 18+ for geared two-wheelers & Light Motor Vehicles (LMV / cars), 20+ for transport/commercial vehicles.',
        'Permanent DL requires holding a valid Learner Licence (LL) for at least 30 days and within its 6-month validity window.',
        'Form 1 self-declaration applies generally; Form 1A medical fitness certificate is mandatory for applicants aged 40+ or transport categories.',
      ],
      requiredDocuments: [
        {
          name: 'Age / Date of Birth Proof',
          notes: 'Birth Certificate, Class 10th Certificate, School Leaving Certificate, Passport, or Aadhaar.',
        },
        {
          name: 'Present Residential Address Proof',
          notes: 'Aadhaar, Voter ID, Ration Card, Utility Bill, Rent Agreement, or Passport.',
        },
        {
          name: 'Form 1 Physical Fitness Self-Declaration',
          notes: 'Submitted online during Sarathi application.',
        },
      ],
      conditionalDocuments: [
        {
          condition: 'Applicant aged 40+ OR Transport / Commercial vehicle class',
          document: 'Form 1A Medical Certificate signed by a registered medical practitioner',
          notes: 'Conditional — not required for applicants under 40 applying only for non-transport vehicles.',
        },
        {
          condition: 'Permanent Driving Licence application',
          document: 'Valid Learner Licence (held 30+ days, within 6 months)',
          notes: 'Expired Learner Licences require re-applying for a fresh LL.',
        },
        {
          condition: 'DL Renewal or Duplicate DL',
          document: 'Existing/Expired DL details (or Police FIR / Affidavit for Duplicate)',
          notes: 'Late renewal rules and contactless eligibility vary by state.',
        },
      ],
      applicationProcedure: [
        `Select ${cleanState} and jurisdiction ${rtoLabel} on sarathi.parivahan.gov.in.`,
        'Apply for Learner Licence (LL) first if you do not already hold a valid 30-day-old LL.',
        'Upload Age/Address proofs, Form 1 (and Form 1A if aged 40+ or transport), and check exact portal fee.',
        'Complete online/RTO road-sign test for LL, wait 30+ days, then book Permanent DL driving skill test slot.',
      ],
      fees: 'Dynamic — Sarathi LL, DL test, smart-card, and late renewal charges depend on state & vehicle class; confirm on sarathi.parivahan.gov.in.',
      processingTime: 'LL valid 6 months; Permanent DL eligible 30 days after LL issue (slot timing varies by RTO).',
      officialSources: sources,
      lastVerifiedDate: KNOWLEDGE_BASE_LAST_VERIFIED_DATE,
      verificationStatus: checkKnowledgeVerificationCurrency(
        KNOWLEDGE_BASE_LAST_VERIFIED_DATE,
        isSupported ? 'Verified' : 'Pending Verification'
      ),
      verificationNote: isSupported
        ? `Verified Sarathi Parivahan & ${cleanState} transport rules (${rtoLabel}).`
        : `Central Sarathi Motor Vehicles rules verified; confirm state-specific RTO fees and contactless options for ${cleanState} on sarathi.parivahan.gov.in.`,
    };
  }

  // Passport
  const isHP = cleanState === 'Himachal Pradesh';
  const rpoOffice = dist?.passportCenter || 'Regional Passport Office (check passportindia.gov.in)';
  return {
    id: `kb-passport-${cleanState.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    serviceId: 'passport',
    serviceName: 'Passport',
    category: 'central',
    state: cleanState,
    district: dist?.name || cleanDistrict,
    issuingAuthority: isHP
      ? `Ministry of External Affairs · ${rpoOffice}`
      : `Ministry of External Affairs · Passport Seva (${rpoOffice})`,
    eligibilityRequirements: [
      'Central Government Passport Seva rules apply across all Indian States & Union Territories.',
      'Separate workflows for Fresh vs Re-issue, Adult (18+) vs Minor (<18), and Normal vs Tatkaal.',
      'Class 10th Matriculation or higher eligible qualification establishes Non-ECR (ECNR) status; otherwise ECR category rules may apply.',
    ],
    requiredDocuments: [
      {
        name: 'Present Residential Address Proof',
        notes: 'Aadhaar, Utility Bill, Voter ID, Ration Card, or Registered Rent Agreement per Passport Seva Document Advisor.',
      },
      {
        name: 'Date of Birth Proof',
        notes: 'Birth Certificate, Class 10th Certificate, School Leaving Certificate, or Aadhaar.',
      },
    ],
    conditionalDocuments: [
      {
        condition: 'Passport Re-issue',
        document: 'Previous Passport Booklet (or Police FIR/Report + Annexure F if lost/damaged)',
        notes: 'Mandatory for Re-issue appointments at PSK/POPSK.',
      },
      {
        condition: 'Minor applicant (below 18 years)',
        document: 'Annexure D Consent Declaration & Parents Identity / Passport Copies',
        notes: 'Parent details must align consistently across application and proofs.',
      },
      {
        condition: 'Tatkaal Scheme',
        document: 'Prescribed Tatkaal Verification Documents',
        notes: 'Verify eligible Tatkaal documents directly on passportindia.gov.in before fee payment.',
      },
      {
        condition: 'Non-ECR Eligibility',
        document: 'Class 10th / Matriculation Certificate or eligible Non-ECR proof',
        notes: 'Optional if applying under ECR category.',
      },
    ],
    applicationProcedure: [
      'Confirm required documents and exact fee using the Passport Seva Document Advisor and Fee Calculator on passportindia.gov.in.',
      `Register, submit online form (Fresh/Re-issue, Normal/Tatkaal), and book PSK/POPSK biometric appointment (${rpoOffice}).`,
      'Attend PSK/POPSK with ARN receipt and original documents for biometric & document verification.',
      'Complete Police Verification and track passport printing/dispatch online.',
    ],
    fees: 'Dynamic — varies by Adult vs Minor, Fresh vs Re-issue/Lost, 36 vs 60 pages, and Normal vs Tatkaal; confirm via Passport Seva Fee Calculator.',
    processingTime: 'Variable — depends on PSK appointment availability, Normal vs Tatkaal, and police verification.',
    officialSources: [
      { label: 'Passport Seva (MEA)', url: KB_OFFICIAL_PORTALS.passportSeva },
    ],
    lastVerifiedDate: KNOWLEDGE_BASE_LAST_VERIFIED_DATE,
    verificationStatus: checkKnowledgeVerificationCurrency(
      KNOWLEDGE_BASE_LAST_VERIFIED_DATE,
      'Verified'
    ),
    verificationNote: isHP
      ? `All 12 Himachal Pradesh districts fall under RPO Shimla (${rpoOffice}).`
      : 'Central Passport Seva rules verified nationwide; confirm local RPO/PSK jurisdiction on passportindia.gov.in.',
  };
}

export function getKnowledgeBaseSnapshotForLocation(
  stateName: string,
  districtName?: string
): KnowledgeBaseEntry[] {
  const serviceIds: ServiceId[] = ['income', 'caste', 'pan', 'dl', 'passport'];
  return serviceIds.map((id) => getGroundedKnowledgeBaseEntry(id, stateName, districtName));
}
