import type { DistrictInfo, ResearchVerificationStatus, ServiceId } from '../types.ts';

export const COVERAGE_COMING_SOON_MESSAGE = 'Coverage Coming Soon – Requirements are being verified.';

export const SUPPORTED_SERVICE_STATES = [
  'Himachal Pradesh',
  'Punjab',
  'Haryana',
  'Delhi (NCT)',
] as const;

export type SupportedStateName = (typeof SUPPORTED_SERVICE_STATES)[number];

export function isSupportedServiceState(stateName: string): boolean {
  return (SUPPORTED_SERVICE_STATES as readonly string[]).includes(stateName);
}

export interface StateServiceSpecificRule {
  stateName: string;
  portalName: string;
  portalUrl: string;
  issuingAuthority: string;
  incomeRuleSummary: string;
  casteRuleSummary: string;
  dlNote: string;
  specialRequirementTag?: string;
  verificationStatus: ResearchVerificationStatus;
  feeNote: string;
  timelineNote: string;
}

export const STATE_SERVICE_RULES: Record<SupportedStateName, StateServiceSpecificRule> = {
  'Himachal Pradesh': {
    stateName: 'Himachal Pradesh',
    portalName: 'HimSeva (HP e-District)',
    portalUrl: 'https://himseva.hp.gov.in/',
    issuingAuthority: 'Tehsildar / Naib Tehsildar (Patwari Inquiry)',
    incomeRuleSummary:
      'Residence proof + family income affidavit/self-declaration from all known sources + conditional occupation evidence; verified by Patwari and approved by Tehsildar.',
    casteRuleSummary:
      'Separate SC, ST, and OBC workflows via HimSeva. Residence proof + community/lineage/Parivar Register evidence; OBC Non-Creamy Layer adds family income verification.',
    dlNote:
      'HP Transport Department (himachal.nic.in/transport/) via Sarathi Parivahan across district RTO/RLA offices.',
    specialRequirementTag: 'HimSeva / Patwari Inquiry · Verified Demo State',
    verificationStatus: 'Verified',
    feeNote: 'Dynamic — Government/portal fee separate from optional Lok Mitra Kendra (LMK) charges.',
    timelineNote: 'Dynamic — Varies with Patwari inquiry and document completeness.',
  },
  Punjab: {
    stateName: 'Punjab',
    portalName: 'e-Sewa Punjab / Sewa Kendra',
    portalUrl: 'https://esewa.punjab.gov.in/',
    issuingAuthority: 'Tehsildar / Naib Tehsildar (Sewa Kendra & Patwari Report)',
    incomeRuleSummary:
      'Self-declaration of family income, residence & identity proof, and Patwari / Municipal verification submitted online or through a district Sewa Kendra.',
    casteRuleSummary:
      'Separate SC and BC/OBC workflows via e-Sewa Punjab / Sewa Kendra. Requires residence proof, community/lineage verification (Sarpanch/Councillor/Patwari report), plus income proof for BC/OBC Non-Creamy Layer.',
    dlNote:
      'Punjab Transport Department via Sarathi Parivahan (sarathi.parivahan.gov.in) at District DTO / SDM-RTA.',
    specialRequirementTag: 'Sewa Kendra / e-Sewa Punjab',
    verificationStatus: 'Verified',
    feeNote: 'Dynamic — Govt fee & Sewa Kendra facilitation fee vary by route; confirm on esewa.punjab.gov.in.',
    timelineNote: 'Dynamic — Confirm live service timeline on e-Sewa Punjab.',
  },
  Haryana: {
    stateName: 'Haryana',
    portalName: 'Antyodaya-Saral Haryana',
    portalUrl: 'https://saralharyana.gov.in/',
    issuingAuthority: 'Tehsildar / Naib Tehsildar (Saral Portal)',
    incomeRuleSummary:
      'Haryana Income Certificate verification uses Parivar Pehchan Patra (PPP / Family ID) income records where applicable, alongside residence/identity verification on Saral Haryana.',
    casteRuleSummary:
      'Separate SC, BC-A/BC-B/OBC workflows on Antyodaya-Saral Haryana. PPP Family ID verification and residence/community proof are checked; BC/OBC Non-Creamy Layer checks family income criteria.',
    dlNote:
      'Haryana Transport Department via Sarathi Parivahan at District SDM / RLA.',
    specialRequirementTag: 'Saral Haryana & PPP (Family ID) Check',
    verificationStatus: 'Verified',
    feeNote: 'Dynamic — Govt & Atal Seva Kendra / Saral charges separate; check saralharyana.gov.in.',
    timelineNote: 'Dynamic — Confirm live timeline on Saral Haryana.',
  },
  'Delhi (NCT)': {
    stateName: 'Delhi (NCT)',
    portalName: 'e-District Delhi',
    portalUrl: 'https://edistrict.delhigovt.nic.in/',
    issuingAuthority: 'SDM / Tehsildar (Revenue Dept, Govt of NCT of Delhi)',
    incomeRuleSummary:
      'Residence proof in Delhi, self-declaration of family income, and identity/supporting proof submitted via e-District Delhi for SDM/Tehsildar verification.',
    casteRuleSummary:
      'Separate SC/ST and OBC (Delhi) workflows on e-District Delhi. Requires Delhi residence continuity proof and supporting community/relative lineage documentation; OBC Non-Creamy Layer adds income proof.',
    dlNote:
      'Delhi Transport Department Zonal Offices via Sarathi Parivahan (contactless Aadhaar e-KYC available for eligible routes).',
    specialRequirementTag: 'e-District Delhi · SDM Jurisdiction',
    verificationStatus: 'Verified',
    feeNote: 'Dynamic — Check e-District Delhi portal for official processing details (optional CSC charges separate).',
    timelineNote: 'Dynamic — Depends on SDM / Revenue verification.',
  },
};

export const PUNJAB_DISTRICTS: DistrictInfo[] = [
  'Amritsar',
  'Barnala',
  'Bathinda',
  'Faridkot',
  'Fatehgarh Sahib',
  'Fazilka',
  'Ferozepur',
  'Gurdaspur',
  'Hoshiarpur',
  'Jalandhar',
  'Kapurthala',
  'Ludhiana',
  'Malerkotla',
  'Mansa',
  'Moga',
  'Pathankot',
  'Patiala',
  'Rupnagar',
  'SAS Nagar (Mohali)',
  'Sangrur',
  'SBS Nagar (Nawanshahr)',
  'Sri Muktsar Sahib',
  'Tarn Taran',
].map((name) => ({
  name,
  code: name.replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase(),
  rto: `Punjab Transport RTO (${name})`,
  tehsil: `Tehsildar / Sewa Kendra (${name})`,
  passportCenter: 'Regional Passport Office (check passportindia.gov.in)',
  note: 'e-Sewa Punjab / Sewa Kendra · District Transport Office · Sarathi Parivahan',
}));

export const HARYANA_DISTRICTS: DistrictInfo[] = [
  'Ambala',
  'Bhiwani',
  'Charkhi Dadri',
  'Faridabad',
  'Fatehabad',
  'Gurugram',
  'Hisar',
  'Jhajjar',
  'Jind',
  'Kaithal',
  'Karnal',
  'Kurukshetra',
  'Mahendragarh',
  'Nuh',
  'Palwal',
  'Panchkula',
  'Panipat',
  'Rewari',
  'Rohtak',
  'Sirsa',
  'Sonipat',
  'Yamunanagar',
].map((name) => ({
  name,
  code: name.replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase(),
  rto: `Haryana RLA / SDM (${name})`,
  tehsil: `Tehsildar / Saral Kendra (${name})`,
  passportCenter: 'Regional Passport Office (check passportindia.gov.in)',
  note: 'Antyodaya-Saral Haryana · PPP Family ID Check · Sarathi Parivahan',
}));

export const DELHI_DISTRICTS: DistrictInfo[] = [
  'Central Delhi',
  'East Delhi',
  'New Delhi',
  'North Delhi',
  'North East Delhi',
  'North West Delhi',
  'Shahdara',
  'South Delhi',
  'South East Delhi',
  'South West Delhi',
  'West Delhi',
].map((name) => ({
  name,
  code: name.replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase(),
  rto: `Delhi Zonal Transport Office (${name})`,
  tehsil: `SDM / Tehsildar (${name})`,
  passportCenter: 'RPO Delhi (check passportindia.gov.in)',
  note: 'e-District Delhi · Revenue SDM Jurisdiction · Sarathi Parivahan',
}));

export function getStateRuleSummary(
  stateName: string,
  serviceId: ServiceId
): { isSupported: boolean; portalUrl: string; portalLabel: string; note: string; status: ResearchVerificationStatus } {
  if (serviceId === 'pan') {
    return {
      isSupported: true,
      portalUrl: 'https://www.incometax.gov.in/',
      portalLabel: 'Income Tax Portal (incometax.gov.in)',
      note: 'Central Income Tax Department & Protean / UTIITSL rules apply across all Indian States & UTs.',
      status: 'Verified',
    };
  }
  if (serviceId === 'passport') {
    return {
      isSupported: true,
      portalUrl: 'https://www.passportindia.gov.in/',
      portalLabel: 'Passport Seva (passportindia.gov.in)',
      note: 'Central Ministry of External Affairs Passport Seva rules apply nationwide.',
      status: 'Verified',
    };
  }
  if ((SUPPORTED_SERVICE_STATES as readonly string[]).includes(stateName)) {
    const rule = STATE_SERVICE_RULES[stateName as SupportedStateName];
    if (serviceId === 'income') {
      return {
        isSupported: true,
        portalUrl: rule.portalUrl,
        portalLabel: rule.portalName,
        note: rule.incomeRuleSummary,
        status: rule.verificationStatus,
      };
    }
    if (serviceId === 'caste') {
      return {
        isSupported: true,
        portalUrl: rule.portalUrl,
        portalLabel: rule.portalName,
        note: rule.casteRuleSummary,
        status: rule.verificationStatus,
      };
    }
    return {
      isSupported: true,
      portalUrl: 'https://sarathi.parivahan.gov.in/',
      portalLabel: 'Sarathi Parivahan (sarathi.parivahan.gov.in)',
      note: rule.dlNote,
      status: rule.verificationStatus,
    };
  }
  if (serviceId === 'dl') {
    return {
      isSupported: true,
      portalUrl: 'https://sarathi.parivahan.gov.in/',
      portalLabel: 'Sarathi Parivahan (sarathi.parivahan.gov.in)',
      note: `Central Sarathi Motor Vehicles rules apply; confirm state-specific RTO fees for ${stateName}.`,
      status: 'Dynamic',
    };
  }
  return {
    isSupported: false,
    portalUrl: '',
    portalLabel: 'Coverage Coming Soon',
    note: COVERAGE_COMING_SOON_MESSAGE,
    status: 'Coverage Coming Soon',
  };
}
