import {
  ChecklistItem,
  CitizenDocument,
  DistrictInfo,
  RegionInfo,
  RoadmapStep,
  SavedApplication,
  ServiceDefinition,
  ServiceId,
  ServiceLocationMetadata,
  ServiceSourceRecord,
  WarningItem,
} from '../types';
import { isDocumentExpired } from '../services/documentService';

import {
  COVERAGE_COMING_SOON_MESSAGE,
  DELHI_DISTRICTS,
  HARYANA_DISTRICTS,
  isSupportedServiceState,
  PUNJAB_DISTRICTS,
  STATE_SERVICE_RULES,
  SupportedStateName,
} from './stateRulesData';

export const LAST_VERIFIED_DATE = '2026-12-02';

export const OFFICIAL_PORTALS = {
  himseva: 'https://himseva.hp.gov.in/',
  hpTransport: 'https://himachal.nic.in/transport/',
  sewaPunjab: 'https://esewa.punjab.gov.in/',
  saralHaryana: 'https://saralharyana.gov.in/',
  edistrictDelhi: 'https://edistrict.delhigovt.nic.in/',
  sarathi: 'https://sarathi.parivahan.gov.in/',
  incomeTax: 'https://www.incometax.gov.in/',
  passportSeva: 'https://www.passportindia.gov.in/',
} as const;

export const UNVERIFIED_STATE_NOTE = COVERAGE_COMING_SOON_MESSAGE;
export const UNVERIFIED_CONFIRM_NOTE = 'Coverage Coming Soon – Requirements are being verified. Confirm with the relevant government department.';

export const INDIAN_REGIONS: RegionInfo[] = [
  {
    name: 'Andhra Pradesh',
    code: 'AP',
    type: 'State',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 26,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
  {
    name: 'Arunachal Pradesh',
    code: 'AR',
    type: 'State',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 26,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
  {
    name: 'Assam',
    code: 'AS',
    type: 'State',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 35,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
  {
    name: 'Bihar',
    code: 'BR',
    type: 'State',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 38,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
  {
    name: 'Chhattisgarh',
    code: 'CG',
    type: 'State',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 33,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
  {
    name: 'Goa',
    code: 'GA',
    type: 'State',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 2,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
  {
    name: 'Gujarat',
    code: 'GJ',
    type: 'State',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 33,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
  {
    name: 'Haryana',
    code: 'HR',
    type: 'State',
    verified: false,
    supportedForServices: true,
    coverageStatus: 'Verified',
    portal: 'saralharyana.gov.in',
    portalUrl: OFFICIAL_PORTALS.saralHaryana,
    rpo: 'RPO Delhi / Chandigarh (check passportindia.gov.in)',
    districtCount: 22,
    summaryNote:
      'Supported state · Antyodaya-Saral Haryana portal with Parivar Pehchan Patra (PPP) verification & Sarathi Haryana.',
  },
  {
    name: 'Himachal Pradesh',
    code: 'HP',
    type: 'Demo',
    verified: true,
    supportedForServices: true,
    coverageStatus: 'Verified',
    portal: 'himseva.hp.gov.in',
    portalUrl: OFFICIAL_PORTALS.himseva,
    rpo: 'RPO Shimla',
    districtCount: 12,
    summaryNote:
      'Primary verified demonstration state · All 12 districts mapped with HimSeva, HP Transport / Sarathi, and RPO Shimla details.',
  },
  {
    name: 'Jharkhand',
    code: 'JH',
    type: 'State',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 24,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
  {
    name: 'Karnataka',
    code: 'KA',
    type: 'State',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 31,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
  {
    name: 'Kerala',
    code: 'KL',
    type: 'State',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 14,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
  {
    name: 'Madhya Pradesh',
    code: 'MP',
    type: 'State',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 55,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
  {
    name: 'Maharashtra',
    code: 'MH',
    type: 'State',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 36,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
  {
    name: 'Manipur',
    code: 'MN',
    type: 'State',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 16,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
  {
    name: 'Meghalaya',
    code: 'ML',
    type: 'State',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 12,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
  {
    name: 'Mizoram',
    code: 'MZ',
    type: 'State',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 11,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
  {
    name: 'Nagaland',
    code: 'NL',
    type: 'State',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 16,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
  {
    name: 'Odisha',
    code: 'OD',
    type: 'State',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 30,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
  {
    name: 'Punjab',
    code: 'PB',
    type: 'State',
    verified: false,
    supportedForServices: true,
    coverageStatus: 'Verified',
    portal: 'esewa.punjab.gov.in',
    portalUrl: OFFICIAL_PORTALS.sewaPunjab,
    rpo: 'RPO Chandigarh / Jalandhar / Amritsar',
    districtCount: 23,
    summaryNote:
      'Supported state · e-Sewa Punjab / Sewa Kendra workflows for Income & Caste Certificates alongside Sarathi Punjab.',
  },
  {
    name: 'Rajasthan',
    code: 'RJ',
    type: 'State',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 50,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
  {
    name: 'Sikkim',
    code: 'SK',
    type: 'State',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 6,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
  {
    name: 'Tamil Nadu',
    code: 'TN',
    type: 'State',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 38,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
  {
    name: 'Telangana',
    code: 'TS',
    type: 'State',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 33,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
  {
    name: 'Tripura',
    code: 'TR',
    type: 'State',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 8,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
  {
    name: 'Uttar Pradesh',
    code: 'UP',
    type: 'State',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 75,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
  {
    name: 'Uttarakhand',
    code: 'UK',
    type: 'State',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 13,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
  {
    name: 'West Bengal',
    code: 'WB',
    type: 'State',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 23,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
  {
    name: 'Andaman & Nicobar Islands',
    code: 'AN',
    type: 'UT',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 3,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
  {
    name: 'Chandigarh',
    code: 'CH',
    type: 'UT',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 1,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
  {
    name: 'Dadra & Nagar Haveli & Daman & Diu',
    code: 'DN',
    type: 'UT',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 3,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
  {
    name: 'Delhi (NCT)',
    code: 'DL',
    type: 'UT',
    verified: false,
    supportedForServices: true,
    coverageStatus: 'Verified',
    portal: 'edistrict.delhigovt.nic.in',
    portalUrl: OFFICIAL_PORTALS.edistrictDelhi,
    rpo: 'RPO Delhi (PSK / POPSK)',
    districtCount: 11,
    summaryNote:
      'Supported UT · e-District Delhi revenue workflows (SDM / Tehsildar) alongside Delhi Transport via Sarathi.',
  },
  {
    name: 'Jammu & Kashmir',
    code: 'JK',
    type: 'UT',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 20,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
  {
    name: 'Ladakh',
    code: 'LA',
    type: 'UT',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 2,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
  {
    name: 'Lakshadweep',
    code: 'LD',
    type: 'UT',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 1,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
  {
    name: 'Puducherry',
    code: 'PY',
    type: 'UT',
    verified: false,
    portal: 'Not verified',
    portalUrl: '',
    rpo: 'Not verified (check passportindia.gov.in)',
    districtCount: 4,
    summaryNote: UNVERIFIED_STATE_NOTE,
  },
];

export const HIMACHAL_DISTRICTS: DistrictInfo[] = [
  {
    name: 'Bilaspur',
    code: 'BLS',
    rto: 'HP-24 (RLA Bilaspur)',
    tehsil: 'Tehsildar / Naib Tehsildar (Bilaspur District)',
    passportCenter: 'RPO Shimla (PSK Shimla / POPSK Hamirpur)',
    note: 'HimSeva Portal · District Transport/RLA · RPO Shimla jurisdiction',
  },
  {
    name: 'Chamba',
    code: 'CHM',
    rto: 'HP-48 (RLA Chamba)',
    tehsil: 'Tehsildar / Naib Tehsildar (Chamba District)',
    passportCenter: 'RPO Shimla (PSK Shimla / POPSK Palampur)',
    note: 'HimSeva Portal · District Transport/RLA · RPO Shimla jurisdiction',
  },
  {
    name: 'Hamirpur',
    code: 'HMR',
    rto: 'HP-22 (RLA Hamirpur)',
    tehsil: 'Tehsildar / Naib Tehsildar (Hamirpur District)',
    passportCenter: 'RPO Shimla (POPSK Hamirpur / PSK Shimla)',
    note: 'HimSeva Portal · District Transport/RLA · RPO Shimla jurisdiction',
  },
  {
    name: 'Kangra',
    code: 'KNG',
    rto: 'HP-39 / HP-40 (RTO / RLA Kangra)',
    tehsil: 'Tehsildar / Naib Tehsildar (Kangra District)',
    passportCenter: 'RPO Shimla (POPSK Palampur / PSK Shimla)',
    note: 'HimSeva Portal · RTO/RLA Kangra · RPO Shimla jurisdiction',
  },
  {
    name: 'Kinnaur',
    code: 'KNR',
    rto: 'HP-25 (RLA Kinnaur)',
    tehsil: 'Tehsildar / Naib Tehsildar (Kinnaur District)',
    passportCenter: 'RPO Shimla (PSK Shimla)',
    note: 'HimSeva Portal · Tribal Sub-Plan District · RPO Shimla jurisdiction',
  },
  {
    name: 'Kullu',
    code: 'KLU',
    rto: 'HP-34 (RLA Kullu)',
    tehsil: 'Tehsildar / Naib Tehsildar (Kullu District)',
    passportCenter: 'RPO Shimla (PSK Shimla / POPSK Palampur)',
    note: 'HimSeva Portal · District Transport/RLA · RPO Shimla jurisdiction',
  },
  {
    name: 'Lahaul and Spiti',
    code: 'LSP',
    rto: 'HP-42 (RLA Lahaul & Spiti)',
    tehsil: 'Tehsildar / Naib Tehsildar (Keylong / Kaza)',
    passportCenter: 'RPO Shimla (PSK Shimla / POPSK Palampur)',
    note: 'HimSeva Portal · Tribal Sub-Plan District · RPO Shimla jurisdiction',
  },
  {
    name: 'Mandi',
    code: 'MND',
    rto: 'HP-33 (RTO / RLA Mandi)',
    tehsil: 'Tehsildar / Naib Tehsildar (Mandi District)',
    passportCenter: 'RPO Shimla (PSK Shimla / POPSK Palampur)',
    note: 'HimSeva Portal · RTO/RLA Mandi · RPO Shimla jurisdiction',
  },
  {
    name: 'Shimla',
    code: 'SHM',
    rto: 'HP-03 / HP-51 / HP-52 (RTO / RLA Shimla)',
    tehsil: 'Tehsildar / Naib Tehsildar (Shimla District)',
    passportCenter: 'RPO Shimla (PSK Shimla, Panthaghati)',
    note: 'State Capital · HimSeva Portal · RPO Shimla HQ',
  },
  {
    name: 'Sirmaur',
    code: 'SMR',
    rto: 'HP-18 (RLA Nahan / Sirmaur)',
    tehsil: 'Tehsildar / Naib Tehsildar (Sirmaur District)',
    passportCenter: 'RPO Shimla (PSK Shimla)',
    note: 'HimSeva Portal · District Transport/RLA · RPO Shimla jurisdiction',
  },
  {
    name: 'Solan',
    code: 'SLN',
    rto: 'HP-14 (RLA Solan)',
    tehsil: 'Tehsildar / Naib Tehsildar (Solan District)',
    passportCenter: 'RPO Shimla (PSK Shimla)',
    note: 'HimSeva Portal · District Transport/RLA · RPO Shimla jurisdiction',
  },
  {
    name: 'Una',
    code: 'UNA',
    rto: 'HP-20 (RLA Una)',
    tehsil: 'Tehsildar / Naib Tehsildar (Una District)',
    passportCenter: 'RPO Shimla (POPSK Hamirpur / PSK Shimla)',
    note: 'HimSeva Portal · District Transport/RLA · RPO Shimla jurisdiction',
  },
];

export function isRegionVerified(stateName: string): boolean {
  return stateName === 'Himachal Pradesh';
}

export function getDistrictsForRegion(stateName: string): DistrictInfo[] {
  if (stateName === 'Himachal Pradesh') {
    return HIMACHAL_DISTRICTS;
  }
  if (stateName === 'Punjab') {
    return PUNJAB_DISTRICTS;
  }
  if (stateName === 'Haryana') {
    return HARYANA_DISTRICTS;
  }
  if (stateName === 'Delhi (NCT)') {
    return DELHI_DISTRICTS;
  }
  return [];
}

export const SERVICE_SOURCE_RECORDS: ServiceSourceRecord[] = [
  {
    serviceName: 'Income Certificate',
    requirement:
      'Valid residence proof, affidavit stating family income from all known sources, and additional income evidence where prescribed (e.g. salary/pension/land records); verified by Patwari and approved by Tehsildar/Naib Tehsildar.',
    applicableCategory: 'State & District Revenue Service',
    applicableState: 'Himachal Pradesh',
    officialSourceUrl: OFFICIAL_PORTALS.himseva,
    verificationStatus: 'Officially verified',
    lastVerifiedDate: LAST_VERIFIED_DATE,
  },
  {
    serviceName: 'Income Certificate',
    requirement: 'Government portal/processing fees separate from optional Lok Mitra Kendra (LMK) / CSC service-centre user charges.',
    applicableCategory: 'Fee Structure',
    applicableState: 'Himachal Pradesh',
    officialSourceUrl: OFFICIAL_PORTALS.himseva,
    verificationStatus: 'Variable; check official portal',
    lastVerifiedDate: LAST_VERIFIED_DATE,
  },
  {
    serviceName: 'Caste Certificate (SC / ST / OBC)',
    requirement:
      'Separate SC, ST, and OBC workflows. Residence proof + category-specific community/lineage supporting proof; OBC Non-Creamy Layer additionally requires income verification.',
    applicableCategory: 'State & District Revenue Service',
    applicableState: 'Himachal Pradesh',
    officialSourceUrl: OFFICIAL_PORTALS.himseva,
    verificationStatus: 'Officially verified',
    lastVerifiedDate: LAST_VERIFIED_DATE,
  },
  {
    serviceName: 'PAN Card',
    requirement:
      'Fresh PAN, Correction, Reprint, and Eligible Instant e-PAN (free paperless service for Aadhaar-OTP holders with no existing PAN). Holding more than one PAN is prohibited under Section 272B of the Income Tax Act.',
    applicableCategory: 'Central Tax Service',
    applicableState: 'All India',
    officialSourceUrl: OFFICIAL_PORTALS.incomeTax,
    verificationStatus: 'Officially verified',
    lastVerifiedDate: LAST_VERIFIED_DATE,
  },
  {
    serviceName: 'PAN Card',
    requirement: 'Protean / UTIITSL processing & dispatch fees vary by service route (Instant e-PAN vs Form 49A / Correction / Reprint & domestic vs foreign dispatch).',
    applicableCategory: 'Fee Structure',
    applicableState: 'All India',
    officialSourceUrl: OFFICIAL_PORTALS.incomeTax,
    verificationStatus: 'Variable; check official portal',
    lastVerifiedDate: LAST_VERIFIED_DATE,
  },
  {
    serviceName: 'Driving Licence',
    requirement:
      'Learner Licence (valid 6 months; Permanent DL eligible after 30 days), Renewal, and Duplicate DL. Minimum age varies by vehicle class (16 gearless <=50cc, 18 geared/LMV, 20 transport). Form 1 applies to all; Form 1A medical certificate applies conditionally (40+ / transport).',
    applicableCategory: 'Central & State Transport Service',
    applicableState: 'Himachal Pradesh & All India (Sarathi)',
    officialSourceUrl: OFFICIAL_PORTALS.sarathi,
    verificationStatus: 'Officially verified',
    lastVerifiedDate: LAST_VERIFIED_DATE,
  },
  {
    serviceName: 'Driving Licence',
    requirement: 'Himachal Pradesh Transport Department regional RTO/RLA licensing rules and Sarathi fee schedule.',
    applicableCategory: 'State Transport Authority',
    applicableState: 'Himachal Pradesh',
    officialSourceUrl: OFFICIAL_PORTALS.hpTransport,
    verificationStatus: 'Variable; check official portal',
    lastVerifiedDate: LAST_VERIFIED_DATE,
  },
  {
    serviceName: 'Passport',
    requirement:
      'Fresh and Re-issue workflows for Adult and Minor under Normal and Tatkaal schemes. RPO Shimla oversees all 12 districts of Himachal Pradesh via PSK Shimla and jurisdictional POPSKs.',
    applicableCategory: 'Central Consular Service',
    applicableState: 'All India (RPO Shimla for Himachal Pradesh)',
    officialSourceUrl: OFFICIAL_PORTALS.passportSeva,
    verificationStatus: 'Officially verified',
    lastVerifiedDate: LAST_VERIFIED_DATE,
  },
  {
    serviceName: 'Passport',
    requirement: 'Passport fee varies by applicant age, Fresh vs Re-issue/Lost/Damaged, 36 vs 60 pages, and Normal vs Tatkaal; confirm via Passport Seva Fee Calculator.',
    applicableCategory: 'Fee Structure',
    applicableState: 'All India',
    officialSourceUrl: OFFICIAL_PORTALS.passportSeva,
    verificationStatus: 'Variable; check official portal',
    lastVerifiedDate: LAST_VERIFIED_DATE,
  },
];

export const SERVICES: Record<ServiceId, ServiceDefinition> = {
  income: {
    id: 'income',
    code: 'INC',
    name: 'Income Certificate',
    shortName: 'Income Certificate',
    category: 'state',
    categoryBadge: 'State & District',
    badgeVariant: 'primary',
    footerBadge: 'HimSeva HP Verified',
    footerBadgeVariant: 'success',
    purpose: 'Certifies annual family income from all known sources for schemes, admissions, and concessions.',
    department: 'State Revenue Department (Tehsildar / SDM / e-District)',
    applicationType: 'Hybrid',
    requiredProfileInfo: ['Full Name', 'State & District', 'Occupation / Income Source', 'Address Type'],
    shortSummary:
      'Residence proof, family income affidavit from known sources, and conditional occupation evidence for Himachal Pradesh & supported states.',
    exploreDesc:
      'Certifies annual family income from all known sources via HimSeva (HP) after Patwari inquiry and Tehsildar approval.',
    issuingOfficeLabel: 'Issuing Office',
    issuingOffice: 'Tehsildar / HimSeva HP',
    feeLabel: 'Fee Status',
    typicalFee: 'Govt + optional LMK fee',
    timeline: 'Varies with Patwari inquiry',
    officialPortalUrl: OFFICIAL_PORTALS.himseva,
    officialPortalLabel: 'HimSeva Portal (himseva.hp.gov.in)',
    verificationStatus: 'Officially verified',
    lastVerifiedDate: LAST_VERIFIED_DATE,
    detailBadge: 'State & District · HimSeva HP',
    detailTitlePrefix: 'Income Certificate',
    detailDesc:
      'Issued by the Tehsildar or Naib Tehsildar after local revenue inquiry (Patwari / Municipal report). Requirements shown here are verified for Himachal Pradesh via HimSeva.',
    requirements: [
      'Valid residence proof within the district (e.g., Ration Card, Aadhaar Card, Voter ID, or Utility bill).',
      'Self-declaration / affidavit stating annual family income from all known sources (no unverified stamp-paper rule assumed).',
      'Additional income proof only where prescribed for your income source (e.g., salary slip, pension slip, or land/revenue record).',
      'Field verification by Patwari / local revenue staff followed by Tehsildar / Naib Tehsildar digital approval.',
    ],
    questions: [
      {
        id: 'purpose',
        title: 'What is the purpose of your Income Certificate?',
        helpText: 'Do not assume scholarship or EWS unless you specifically need the certificate for those schemes.',
        options: [
          { id: 'general', label: 'General Official / Family Income Verification' },
          {
            id: 'scholarship',
            label: 'Scholarship / Educational Fee Concession',
            conditional: {
              id: 'scholarship_holder',
              title: 'Conditional Follow-up: Applicant Name Check',
              description: 'Confirm whether the scholarship portal requires parent/guardian or student details on the certificate.',
              options: [
                { id: 'parent', label: 'Parent / Guardian details included' },
                { id: 'student', label: 'Student name directly' },
              ],
            },
          },
          {
            id: 'ews',
            label: 'Economically Weaker Section (EWS) Purpose',
            conditional: {
              id: 'ews_assets',
              title: 'Conditional Follow-up: EWS Eligibility Check',
              description: 'EWS requires separate asset/land limit compliance in addition to family income limits.',
              options: [
                { id: 'under_limit', label: 'Need standard EWS income & asset verification' },
                { id: 'unsure', label: 'Unsure — verify EWS norms with Tehsil first' },
              ],
            },
          },
          { id: 'welfare', label: 'State Welfare / Subsidy / Pension Scheme' },
        ],
      },
      {
        id: 'income_source',
        title: 'What is the primary household income source?',
        helpText: 'Occupation-specific supporting documents are only requested where applicable.',
        options: [
          { id: 'salary', label: 'Salary (Government or Private Employment)' },
          { id: 'agriculture', label: 'Agriculture / Horticulture / Land' },
          { id: 'business', label: 'Business / Self-Employed' },
          { id: 'pension_other', label: 'Pension / Other Known Sources' },
        ],
      },
      {
        id: 'residence_proof',
        title: 'Is valid residence proof in your district currently available?',
        helpText: 'Only mark available if you currently have a valid address/residence document ready to upload.',
        options: [
          { id: 'available', label: 'Available' },
          { id: 'not_available', label: 'Not available yet' },
        ],
      },
      {
        id: 'income_affidavit',
        title: 'Is an affidavit / self-declaration of family income from known sources ready?',
        helpText: 'Confirm availability only; SevaPath never asks for personal ID numbers.',
        options: [
          { id: 'available', label: 'Available' },
          { id: 'not_available', label: 'Not available yet' },
        ],
      },
      {
        id: 'residence_type',
        title: 'Which local verification jurisdiction applies?',
        helpText: 'Rural applications route through the Gram Panchayat / Patwari Halqa; urban applications use Municipal Ward verification.',
        options: [
          { id: 'rural', label: 'Rural Gram Panchayat / Patwari Halqa' },
          { id: 'urban', label: 'Urban Municipal Ward' },
        ],
      },
    ],
  },
  caste: {
    id: 'caste',
    code: 'CST',
    name: 'Caste Certificate',
    shortName: 'Caste Certificate (SC / ST / OBC)',
    category: 'state',
    categoryBadge: 'State & District',
    badgeVariant: 'primary',
    footerBadge: 'SC · ST · OBC Separate',
    footerBadgeVariant: 'success',
    purpose: 'Establishes SC, ST, or OBC category status with separate category-specific evidentiary paths.',
    department: 'State Revenue / Social Justice Department (Tehsildar / SDM)',
    applicationType: 'Hybrid',
    requiredProfileInfo: ['Full Name', 'Father / Mother Name', 'Permanent State & District', 'Income Source (OBC NCL)'],
    shortSummary:
      'Separate SC, ST, and OBC document workflows via HimSeva HP & supported state portals without mixing category-specific rules.',
    exploreDesc:
      'Distinct document paths for Scheduled Caste (SC), Scheduled Tribe (ST), and Other Backward Class (OBC) certificates in Himachal Pradesh.',
    issuingOfficeLabel: 'Issuing Office',
    issuingOffice: 'Tehsildar / SDM (HimSeva)',
    feeLabel: 'Fee Status',
    typicalFee: 'Govt + optional LMK fee',
    timeline: 'Varies with Patwari inquiry',
    officialPortalUrl: OFFICIAL_PORTALS.himseva,
    officialPortalLabel: 'HimSeva Portal (himseva.hp.gov.in)',
    verificationStatus: 'Officially verified',
    lastVerifiedDate: LAST_VERIFIED_DATE,
    detailBadge: 'State & District · Separate SC / ST / OBC Rules',
    detailTitlePrefix: 'Caste Certificate — SC / ST / OBC Guidance',
    detailDesc:
      'SC, ST, and OBC certificates follow separate evidentiary rules. Income verification applies to OBC Non-Creamy Layer status and is not imposed as a universal requirement for SC/ST applications.',
    requirements: [
      'SC & ST: Valid residence proof plus category-specific supporting community/lineage/employer/Panchayat proof.',
      'OBC (Non-Creamy Layer): Valid residence proof, OBC community proof, and Income Certificate / family income verification.',
      'Area/community-specific evidence only where officially prescribed (e.g., notified ST regions).',
      'Local field inquiry via Patwari followed by Tehsildar / SDM digital approval on HimSeva.',
    ],
    questions: [
      {
        id: 'category_type',
        title: 'Which caste category certificate are you applying for?',
        helpText: 'SC, ST, and OBC paths have distinct document checks and are never mixed.',
        options: [
          { id: 'sc', label: 'Scheduled Caste (SC)' },
          { id: 'st', label: 'Scheduled Tribe (ST)' },
          {
            id: 'obc_ncl',
            label: 'Other Backward Class (OBC)',
            conditional: {
              id: 'obc_income',
              title: 'Conditional Follow-up: OBC Non-Creamy Layer Income Proof',
              description: 'OBC Non-Creamy Layer verification typically requires a valid family Income Certificate.',
              options: [
                { id: 'has_income', label: 'Income Certificate / proof available' },
                { id: 'needs_income', label: 'Income Certificate not available yet' },
              ],
            },
          },
        ],
      },
      {
        id: 'usage_scope',
        title: 'Where will this Caste Certificate be submitted?',
        helpText: 'Confirm whether you need State format or Central Government format at submission time.',
        options: [
          { id: 'state', label: 'State Government Schemes & Admissions' },
          { id: 'central', label: 'Central Government Employment / Admissions' },
        ],
      },
      {
        id: 'supporting_evidence',
        title: 'Is category-specific supporting evidence (lineage, Parivar Register, community/employer record) available?',
        helpText: 'Select "Not available yet" if you still need to collect family or community records.',
        options: [
          { id: 'available', label: 'Available' },
          { id: 'not_available', label: 'Not available yet' },
        ],
      },
      {
        id: 'residence_proof',
        title: 'Is valid state residence proof available?',
        helpText: 'Examples include Aadhaar, Voter ID, Ration Card, or Bonafide Himachali proof.',
        options: [
          { id: 'available', label: 'Available' },
          { id: 'not_available', label: 'Not available yet' },
        ],
      },
    ],
  },
  pan: {
    id: 'pan',
    code: 'PAN',
    name: 'PAN Card',
    shortName: 'PAN Card',
    category: 'central',
    categoryBadge: 'Central Govt',
    badgeVariant: 'success',
    footerBadge: 'Fresh · Correction · Reprint · e-PAN',
    footerBadgeVariant: 'success',
    purpose: '10-character Tax Identification Number for financial, banking, and Income Tax compliance.',
    department: 'Income Tax Department (Protean / UTIITSL / e-Filing Portal)',
    applicationType: 'Online',
    requiredProfileInfo: ['Full Name', 'Date of Birth (Adult / Minor)', 'Parent Name (if Form 49A)', 'Residential Address'],
    shortSummary:
      'Covers Fresh PAN, Correction, Reprint, and Eligible Instant e-PAN via Income Tax Portal with duplicate-PAN safeguard.',
    exploreDesc:
      'Official Income Tax India Instant e-PAN and Protean/UTIITSL guidance for Fresh PAN, Correction, and Reprint without outdated flat fees.',
    issuingOfficeLabel: 'Authority',
    issuingOffice: 'Income Tax Dept / Protean / UTIITSL',
    feeLabel: 'Fee Status',
    typicalFee: 'Free e-PAN / Variable portal fee',
    timeline: 'Check official portal',
    officialPortalUrl: OFFICIAL_PORTALS.incomeTax,
    officialPortalLabel: 'Income Tax Portal (incometax.gov.in)',
    verificationStatus: 'Variable; check official portal',
    lastVerifiedDate: LAST_VERIFIED_DATE,
    detailBadge: 'Central Govt · Income Tax Department',
    detailTitlePrefix: 'PAN Card — Income Tax & Authorized Portals',
    detailDesc:
      'Covers Fresh PAN, Correction/Update, Reprint of lost/damaged card, and free Instant e-PAN (for eligible individuals with Aadhaar-linked OTP and no existing PAN). Holding two PANs is prohibited.',
    requirements: [
      'Check first whether you already have an allotted PAN — if yes, use Correction or Reprint rather than Fresh PAN.',
      'Eligible Instant e-PAN (incometax.gov.in): Requires active Aadhaar + linked mobile OTP and no pre-existing PAN.',
      'Correction / Reprint / Standard Form 49A: Processed via authorized Protean or UTIITSL portals with identity/DOB/address proof.',
      'We only track whether your supporting documents are ready — never enter actual PAN or Aadhaar numbers here.',
    ],
    questions: [
      {
        id: 'pan_type',
        title: 'Which PAN service do you need?',
        helpText: 'Instant e-PAN is only for eligible first-time individual applicants with Aadhaar mobile OTP.',
        options: [
          {
            id: 'fresh_pan',
            label: 'Fresh PAN Application',
            conditional: {
              id: 'existing_pan_check',
              title: 'Duplicate PAN Check: Have you ever been allotted a PAN earlier?',
              description: 'Possessing more than one PAN is illegal under Section 272B of the Income Tax Act.',
              options: [
                { id: 'no_existing', label: 'No, I do not have an existing PAN' },
                { id: 'has_existing', label: 'Yes, I already have or lost an existing PAN' },
              ],
            },
          },
          {
            id: 'instant_epan',
            label: 'Eligible Instant e-PAN (Income Tax Portal)',
            conditional: {
              id: 'existing_pan_check',
              title: 'Instant e-PAN Eligibility & Duplicate Check',
              description: 'Instant e-PAN is only for adult individuals without an existing PAN whose mobile number is linked to Aadhaar.',
              options: [
                { id: 'no_existing', label: 'No existing PAN & Aadhaar OTP active' },
                { id: 'has_existing', label: 'Already hold a PAN / No active Aadhaar OTP' },
              ],
            },
          },
          {
            id: 'correction',
            label: 'Correction / Update in Existing PAN Details',
            conditional: {
              id: 'correction_proof',
              title: 'Conditional Follow-up: Proof Supporting Requested Change',
              description: 'Changes to name, date of birth, or photograph require valid supporting documents.',
              options: [
                { id: 'aadhaar_match', label: 'Aadhaar already reflects updated details' },
                { id: 'supporting_doc', label: 'Using Gazette / Birth / Class 10th Certificate' },
              ],
            },
          },
          { id: 'reprint', label: 'Reprint of Lost / Damaged PAN (No Data Changes)' },
        ],
      },
      {
        id: 'aadhaar_available',
        title: 'Is an Aadhaar Card with an active mobile number available?',
        helpText: 'Determines whether paperless e-KYC / Instant e-PAN can be used.',
        options: [
          { id: 'available', label: 'Available (Aadhaar + active mobile OTP)' },
          { id: 'no_otp', label: 'Aadhaar available, but mobile OTP not linked' },
          { id: 'not_available', label: 'Aadhaar not available / using other prescribed ID' },
        ],
      },
      {
        id: 'dob_proof',
        title: 'Is Date of Birth & Identity proof matching your details available?',
        helpText: 'Only confirm availability; do not enter document numbers.',
        options: [
          { id: 'available', label: 'Available' },
          { id: 'not_available', label: 'Not available yet' },
        ],
      },
      {
        id: 'applicant_age',
        title: 'Is the applicant 18 years or older?',
        helpText: 'Minors require Representative Assessee KYC and are not eligible for Instant e-PAN.',
        options: [
          { id: 'adult', label: 'Adult (18+ years)' },
          { id: 'minor', label: 'Minor (Under 18 · Representative Assessee KYC)' },
        ],
      },
    ],
  },
  dl: {
    id: 'dl',
    code: 'DL',
    name: 'Driving Licence',
    shortName: 'Driving Licence',
    category: 'central',
    categoryBadge: 'Sarathi / Transport',
    badgeVariant: 'primary',
    footerBadge: 'LL · DL · Renewal · Duplicate',
    footerBadgeVariant: 'warning',
    purpose: 'Authorizes driving specific motor vehicle categories after Learner Licence & skill verification.',
    department: 'State Transport Department / RTO / RLA (via Parivahan Sarathi)',
    applicationType: 'Hybrid',
    requiredProfileInfo: ['Full Name', 'Date of Birth (16 / 18 / 20 / 40+ rule)', 'State & District RTO'],
    shortSummary:
      'Learner Licence, Permanent DL, Renewal, and Duplicate workflows using Sarathi Parivahan and state transport rules.',
    exploreDesc:
      'Covers Learner Licence, Permanent DL (30+ days after LL), Renewal, and Duplicate DL with vehicle-class age rules and conditional Form 1A medical guidance.',
    issuingOfficeLabel: 'Authority',
    issuingOffice: 'District RTO / RLA (Sarathi)',
    feeLabel: 'Fee Status',
    typicalFee: 'Variable; check Sarathi portal',
    timeline: 'LL valid 6 months · DL after 30 days',
    officialPortalUrl: OFFICIAL_PORTALS.sarathi,
    officialPortalLabel: 'Sarathi Parivahan (sarathi.parivahan.gov.in)',
    secondaryPortalUrl: OFFICIAL_PORTALS.hpTransport,
    secondaryPortalLabel: 'HP Transport Dept (himachal.nic.in/transport)',
    verificationStatus: 'Officially verified',
    lastVerifiedDate: LAST_VERIFIED_DATE,
    detailBadge: 'Sarathi Parivahan · Himachal Transport',
    detailTitlePrefix: 'Driving Licence — Learner, Permanent, Renewal & Duplicate',
    detailDesc:
      'Guided path for Learner Licence, Permanent DL, Renewal, and Duplicate DL. Minimum age and Form 1A medical requirements depend strictly on vehicle category and applicant age.',
    requirements: [
      'Learner Licence must be held for at least 30 days (and within its 6-month validity) before applying for Permanent DL.',
      'Age rules: 16+ for gearless <=50cc (parent consent), 18+ for geared two-wheeler/LMV, 20+ for transport vehicles.',
      'Form 1 self-declaration applies generally; Form 1A medical certificate applies conditionally (e.g., age 40+ or transport category).',
      'Check exact Sarathi / state transport fees online before payment (includes smart-card / test / late renewal fees where applicable).',
    ],
    questions: [
      {
        id: 'dl_stage',
        title: 'Which Driving Licence service are you applying for?',
        helpText: 'Each route triggers different Sarathi steps and required documents.',
        options: [
          { id: 'learner', label: 'Learner Licence (LL)' },
          {
            id: 'permanent',
            label: 'Permanent Driving Licence (DL)',
            conditional: {
              id: 'll_status',
              title: 'Conditional Follow-up: Valid Learner Licence Check',
              description: 'Permanent DL requires a valid Learner Licence that is at least 30 days old and under 6 months old.',
              options: [
                { id: 'valid_ll', label: 'Yes, valid LL held for 30+ days' },
                { id: 'no_or_expired_ll', label: 'No LL / Under 30 days / Expired LL' },
              ],
            },
          },
          { id: 'renewal', label: 'Driving Licence Renewal' },
          { id: 'duplicate', label: 'Duplicate Driving Licence (Lost / Damaged)' },
        ],
      },
      {
        id: 'vehicle_class',
        title: 'Which vehicle category applies?',
        helpText: 'Minimum age and skill-test track requirements depend on vehicle class.',
        options: [
          { id: 'mcwog', label: 'Two-Wheeler Without Gear (<=50cc · Min age 16 with consent)' },
          { id: 'mcwg_lmv', label: 'Geared Two-Wheeler / Light Motor Vehicle (Min age 18)' },
          { id: 'transport', label: 'Transport / Commercial Vehicle (Min age 20)' },
        ],
      },
      {
        id: 'age_bracket',
        title: 'What is the applicant age bracket?',
        helpText: 'Form 1A medical fitness certificate is conditional and not required for every applicant.',
        options: [
          { id: 'age_16_17', label: '16 to 17 years (Gearless <=50cc only, with guardian consent)' },
          { id: 'age_18_39', label: '18 to 39 years' },
          { id: 'age_40_plus', label: '40 years or older (Form 1A medical certificate applies)' },
        ],
      },
      {
        id: 'kyc_docs',
        title: 'Are Age & Address proofs currently available?',
        helpText: 'Confirm readiness only; never enter personal document numbers.',
        options: [
          { id: 'available', label: 'Available' },
          { id: 'not_available', label: 'Not available yet' },
        ],
      },
    ],
  },
  passport: {
    id: 'passport',
    code: 'PSP',
    name: 'Passport',
    shortName: 'Passport (RPO Shimla / Central)',
    category: 'central',
    categoryBadge: 'Central / RPO',
    badgeVariant: 'success',
    footerBadge: 'Fresh · Reissue · Adult · Minor',
    footerBadgeVariant: 'success',
    purpose: 'Official Government of India travel and international identity document.',
    department: 'Ministry of External Affairs (Passport Seva / Regional Passport Office)',
    applicationType: 'Hybrid',
    requiredProfileInfo: ['Full Name', 'Date of Birth (Adult / Minor)', 'Education (ECR / Non-ECR)', 'Present Address'],
    shortSummary:
      'Fresh or Re-issue for Adult and Minor under Normal or Tatkaal via Passport Seva and regional RPOs.',
    exploreDesc:
      'Central Passport Seva workflows supporting Fresh vs Re-issue, Adult vs Minor, and Normal vs Tatkaal with RPO Shimla jurisdiction for Himachal Pradesh.',
    issuingOfficeLabel: 'Office',
    issuingOffice: 'Passport Seva / RPO Shimla',
    feeLabel: 'Fee Status',
    typicalFee: 'Variable; check Fee Calculator',
    timeline: 'Check Passport Seva portal',
    officialPortalUrl: OFFICIAL_PORTALS.passportSeva,
    officialPortalLabel: 'Passport Seva (passportindia.gov.in)',
    verificationStatus: 'Variable; check official portal',
    lastVerifiedDate: LAST_VERIFIED_DATE,
    detailBadge: 'Ministry of External Affairs · Passport Seva',
    detailTitlePrefix: 'Passport — Central Rules & RPO Shimla',
    detailDesc:
      'Central Government passport guidance supporting Fresh and Re-issue applications for Adult and Minor citizens under Normal and Tatkaal schemes. All 12 districts of Himachal Pradesh fall under RPO Shimla.',
    requirements: [
      'Present Address proof and Date of Birth proof matching current official Passport Seva document lists.',
      'Minor applicants require prescribed parent/guardian declarations/annexures and parent identity/passport details.',
      'Re-issue applications require previous passport booklet (or police report/FIR and prescribed annexure if lost/damaged).',
      'Fee varies by age, booklet pages (36 vs 60), Fresh vs Re-issue/Lost, and Normal vs Tatkaal — confirm via the official Fee Calculator.',
    ],
    questions: [
      {
        id: 'passport_type',
        title: 'Are you applying for a Fresh Passport or a Re-issue?',
        helpText: 'Re-issue applies for renewal, exhausted pages, lost/damaged booklet, or personal detail changes.',
        options: [
          { id: 'fresh', label: 'Fresh Passport' },
          {
            id: 'reissue',
            label: 'Re-issue of Existing Passport',
            conditional: {
              id: 'prev_passport',
              title: 'Conditional Follow-up: Previous Passport / Loss Report',
              description: 'Re-issue requires your existing passport booklet (or police FIR/report if lost or stolen).',
              options: [
                { id: 'available', label: 'Previous passport / report available' },
                { id: 'not_available', label: 'Not available yet' },
              ],
            },
          },
        ],
      },
      {
        id: 'applicant_category',
        title: 'Is the applicant an Adult or a Minor?',
        helpText: 'Minor applications require guardian consent annexures and carry different validity rules.',
        options: [
          { id: 'adult', label: 'Adult (18 years and above)' },
          { id: 'minor', label: 'Minor (Below 18 years)' },
        ],
      },
      {
        id: 'scheme_speed',
        title: 'Which application scheme do you plan to select?',
        helpText: 'Tatkaal carries an additional surcharge and stricter verification document rules.',
        options: [
          { id: 'normal', label: 'Normal Scheme' },
          {
            id: 'tatkaal',
            label: 'Tatkaal Scheme',
            conditional: {
              id: 'tatkaal_ready',
              title: 'Conditional Follow-up: Tatkaal Verification Documents',
              description: 'Tatkaal requires matching verification documents as listed on passportindia.gov.in.',
              options: [
                { id: 'ready', label: 'Prescribed Tatkaal documents available' },
                { id: 'unsure', label: 'Need to verify eligible Tatkaal documents' },
              ],
            },
          },
        ],
      },
      {
        id: 'docs_ready',
        title: 'Are Present Address & Date of Birth proofs currently available?',
        helpText: 'Do not enter passport or Aadhaar numbers; only confirm document readiness.',
        options: [
          { id: 'available', label: 'Available' },
          { id: 'not_available', label: 'Not available yet' },
        ],
      },
      {
        id: 'education_ecr',
        title: 'Do you have Class 10th pass or eligible Non-ECR qualification?',
        helpText: 'Determines whether Non-ECR (ECNR) or ECR rules apply.',
        options: [
          { id: 'matric_pass', label: 'Yes, Class 10th pass or eligible Non-ECR category' },
          { id: 'below_10th', label: 'No, below Class 10th (ECR category may apply)' },
        ],
      },
    ],
  },
};

export const SERVICE_LIST: ServiceDefinition[] = [
  SERVICES.income,
  SERVICES.caste,
  SERVICES.pan,
  SERVICES.dl,
  SERVICES.passport,
];

export function generateRefCode(stateName: string, districtName: string, serviceId: ServiceId): string {
  const region = INDIAN_REGIONS.find((r) => r.name === stateName);
  const stateCode = region?.code ?? 'IN';
  const districts = getDistrictsForRegion(stateName);
  const dist = districts.find((d) => d.name === districtName);
  const distCode = dist?.code ?? (isRegionVerified(stateName) ? districtName.slice(0, 3).toUpperCase() : 'GEN');
  const svcCode = SERVICES[serviceId].code;
  const year = new Date().getFullYear();
  return `${stateCode}-${distCode}-${svcCode}-${year}`;
}

export function buildPersonalizedChecklist(
  serviceId: ServiceId,
  stateName: string,
  districtName: string,
  answers: Record<string, string>,
  conditionalAnswers: Record<string, string>,
  documents?: CitizenDocument[]
): ChecklistItem[] {
  const isHP = isRegionVerified(stateName);
  const isSupported = isSupportedServiceState(stateName);
  const stateRule = isSupported ? STATE_SERVICE_RULES[stateName as SupportedStateName] : undefined;
  const locationLabel = isSupported ? `${districtName}, ${stateName}` : stateName;

  const hasValidVaultDoc = (ids: string[]) =>
    Boolean(documents?.some((d) => ids.includes(d.id) && d.status === 'Available' && !isDocumentExpired(d)));

  if (serviceId === 'income') {
    const purpose = answers.purpose || 'general';
    const incomeSource = answers.income_source || 'salary';
    const residenceAvailable =
      answers.residence_proof === 'available' ||
      hasValidVaultDoc(['doc-ration-card', 'doc-aadhaar', 'doc-utility-bill', 'doc-domicile', 'doc-rent-agreement']);
    const affidavitAvailable =
      answers.income_affidavit === 'available' || hasValidVaultDoc(['doc-income-affidavit']);
    const identityAvailable = hasValidVaultDoc([
      'doc-aadhaar',
      'doc-voter-id',
      'doc-existing-pan',
      'doc-existing-passport',
      'doc-existing-dl',
    ]);
    const isRural = (answers.residence_type || 'rural') === 'rural';

    const items: ChecklistItem[] = [
      {
        id: 'inc-residence',
        title: `Residence Proof (${locationLabel})`,
        detail: isHP
          ? `Valid residence proof in ${districtName} (e.g., Ration Card, Aadhaar Card, Voter ID, or Electricity/Water bill).`
          : isSupported && stateRule
            ? `Valid residence proof in ${districtName}, ${stateName} accepted on ${stateRule.portalName} (Ration Card, Aadhaar, Voter ID, or utility bill).`
            : `${UNVERIFIED_CONFIRM_NOTE} Confirm accepted local residence documents for ${stateName}.`,
        kind: 'required',
        done: residenceAvailable,
      },
      {
        id: 'inc-affidavit',
        title: 'Affidavit / Self-Declaration of Family Income from Known Sources',
        detail:
          stateName === 'Haryana'
            ? 'States total annual family income from all known sources; Haryana Saral checks Parivar Pehchan Patra (PPP / Family ID) income data.'
            : 'States total annual family income from all known sources. Confirm local Tehsil format if needed; unverified stamp-paper rules are not assumed.',
        kind: 'required',
        done: affidavitAvailable,
      },
      {
        id: 'inc-identity',
        title: 'Applicant Identity Proof & Recent Photograph',
        detail: 'Official photo identity proof and passport-size photograph for portal upload (self-marked ready once held).',
        kind: 'required',
        done: identityAvailable,
      },
      {
        id: 'inc-local-verify',
        title:
          stateName === 'Haryana'
            ? 'PPP (Family ID) & Tehsil Revenue Verification'
            : isHP
              ? isRural
                ? 'Patwari / Local Rural Revenue Verification'
                : 'Patwari / Urban Municipal Ward Verification'
              : isSupported && stateRule
                ? `${stateRule.issuingAuthority} Verification`
                : 'Local Revenue / Field Verification',
        detail: isHP
          ? `Application on himseva.hp.gov.in is routed for field report before Tehsildar / Naib Tehsildar approval in ${districtName}.`
          : isSupported && stateRule
            ? `Processed in ${districtName}, ${stateName} via ${stateRule.portalName} (${stateRule.issuingAuthority}).`
            : UNVERIFIED_CONFIRM_NOTE,
        kind: 'required',
        done: false,
      },
    ];

    if (incomeSource === 'salary') {
      items.push({
        id: 'inc-src-salary',
        title: 'Salary Slip / Employer Income Certificate',
        detail: 'Conditional income proof where prescribed for salaried household members.',
        kind: 'conditional',
        done: hasValidVaultDoc(['doc-salary-slip', 'doc-itr']),
      });
    } else if (incomeSource === 'agriculture') {
      items.push({
        id: 'inc-src-agri',
        title: 'Land / Revenue Record (where prescribed)',
        detail: 'Conditional supporting record for agricultural or horticultural family income.',
        kind: 'conditional',
        done: hasValidVaultDoc(['doc-agri-record']),
      });
    } else if (incomeSource === 'business') {
      items.push({
        id: 'inc-src-biz',
        title: 'Business / Self-Employment Income Statement',
        detail: 'Conditional supporting accounts or ITR / income declaration if requested during inquiry.',
        kind: 'conditional',
        done: hasValidVaultDoc(['doc-itr']),
      });
    } else if (incomeSource === 'pension_other') {
      items.push({
        id: 'inc-src-pension',
        title: 'Pension Statement / Other Income Proof',
        detail: 'Conditional pension passbook or supporting income statement where applicable.',
        kind: 'conditional',
        done: false,
      });
    }

    if (purpose === 'ews') {
      items.push({
        id: 'inc-ews-assets',
        title: 'EWS Family Asset & Land Limit Verification',
        detail: 'Conditional: EWS certificates require prescribed residential/agricultural asset verification beyond standard income.',
        kind: 'conditional',
        done: false,
      });
    } else if (purpose === 'scholarship') {
      items.push({
        id: 'inc-scholarship-bonafide',
        title: 'Student / Institution Fee-Concession Reference (if requested)',
        detail:
          conditionalAnswers.scholarship_holder === 'student'
            ? 'Conditional: Confirm institution format when issuing directly in the student name.'
            : 'Conditional: Keep institution admission/scholarship circular handy if requested.',
        kind: 'conditional',
        done: false,
      });
    }

    return items;
  }

  if (serviceId === 'caste') {
    const category = answers.category_type || 'sc';
    const supportingReady =
      answers.supporting_evidence === 'available' ||
      hasValidVaultDoc(['doc-community-record', 'doc-family-caste-cert']);
    const residenceReady =
      answers.residence_proof === 'available' ||
      hasValidVaultDoc(['doc-domicile', 'doc-ration-card', 'doc-aadhaar', 'doc-utility-bill']);
    const identityReady = hasValidVaultDoc(['doc-aadhaar', 'doc-voter-id', 'doc-class10-cert']);
    const obcHasIncome =
      conditionalAnswers.obc_income === 'has_income' ||
      hasValidVaultDoc(['doc-existing-income-cert', 'doc-income-affidavit', 'doc-salary-slip', 'doc-itr']);
    const isCentral = answers.usage_scope === 'central';

    const items: ChecklistItem[] = [
      {
        id: 'cst-residence',
        title: `Residence Proof (${locationLabel})`,
        detail: isHP
          ? `Permanent residence proof in ${districtName} (Aadhaar, Voter ID, Ration Card, or Bonafide Himachali certificate).`
          : isSupported && stateRule
            ? `Permanent residence continuity proof in ${districtName}, ${stateName} for ${stateRule.portalName}.`
            : `${UNVERIFIED_CONFIRM_NOTE} Confirm permanent residence rules for ${stateName}.`,
        kind: 'required',
        done: residenceReady,
      },
      {
        id: 'cst-identity',
        title: 'Applicant Identity Proof & Photograph',
        detail: isSupported && stateRule
          ? `Valid photo identity proof for ${stateRule.portalName} portal upload.`
          : 'Valid photo identity proof for citizen portal upload.',
        kind: 'required',
        done: identityReady,
      },
      {
        id: 'cst-supporting',
        title:
          category === 'sc'
            ? 'SC Category Supporting Evidence (Community / Lineage / Parivar Register)'
            : category === 'st'
              ? 'ST Category Supporting Evidence (Community / Area / Lineage Proof)'
              : 'OBC Community Supporting Evidence (Parivar Register / Community Proof)',
        detail:
          category === 'st'
            ? 'Official ST community proof (plus notified-area residence evidence only where specifically applicable, e.g., Trans-Giri/Tribal sub-plan areas).'
            : 'Relevant community, employer/Panchayat, school, or family lineage record supporting category verification.',
        kind: 'required',
        done: supportingReady,
      },
      {
        id: 'cst-patwari',
        title: isHP
          ? 'Patwari / Revenue Inquiry Verification'
          : stateName === 'Haryana'
            ? 'PPP (Family ID) & Revenue Scrutiny'
            : isSupported && stateRule
              ? `${stateRule.issuingAuthority} Verification`
              : 'Local Revenue / Community Verification',
        detail: isHP
          ? `Field verification completed by Patwari before Tehsildar / SDM approval in ${districtName}.`
          : isSupported && stateRule
            ? `${stateRule.casteRuleSummary} (${districtName}, ${stateName}).`
            : UNVERIFIED_CONFIRM_NOTE,
        kind: 'required',
        done: false,
      },
    ];

    if (category === 'obc_ncl') {
      items.push({
        id: 'cst-obc-income',
        title: 'Income Certificate / Non-Creamy Layer Proof (OBC)',
        detail: 'Conditional for OBC Non-Creamy Layer: valid family income verification is required alongside residence and community proof.',
        kind: 'conditional',
        done: obcHasIncome,
      });
    }

    if (isCentral) {
      items.push({
        id: 'cst-central-format',
        title: 'Central Government Prescribed Certificate Format',
        detail: 'Conditional: Select Central Government format option during portal submission if applying for Central jobs/admissions.',
        kind: 'conditional',
        done: false,
      });
    }

    return items;
  }

  if (serviceId === 'pan') {
    const panType = answers.pan_type || 'fresh_pan';
    const aadhaarReady =
      answers.aadhaar_available === 'available' ||
      hasValidVaultDoc(
        panType === 'instant_epan'
          ? ['doc-aadhaar']
          : ['doc-aadhaar', 'doc-voter-id', 'doc-existing-passport', 'doc-existing-dl']
      );
    const dobReady =
      answers.dob_proof === 'available' ||
      hasValidVaultDoc(['doc-birth-cert', 'doc-class10-cert', 'doc-aadhaar', 'doc-existing-passport']);
    const isMinor = answers.applicant_age === 'minor';

    const items: ChecklistItem[] = [
      {
        id: 'pan-aadhaar',
        title:
          panType === 'instant_epan'
            ? 'Aadhaar Card with Active Mobile OTP (Instant e-PAN Prerequisite)'
            : 'Identity & Address Proof (Aadhaar or Prescribed ID)',
        detail:
          panType === 'instant_epan'
            ? 'Required on incometax.gov.in for paperless Instant e-PAN OTP verification.'
            : 'Name and address spelling must match application details cleanly.',
        kind: 'required',
        done: aadhaarReady,
      },
      {
        id: 'pan-dob',
        title: 'Date of Birth Proof (Birth Certificate / Matriculation / Prescribed Proof)',
        detail: 'Do not enter actual ID numbers here; ensure original document is accessible for portal upload/e-KYC.',
        kind: 'required',
        done: dobReady,
      },
    ];

    if (panType === 'correction') {
      items.push({
        id: 'pan-correction-proof',
        title: 'Existing PAN Details & Supporting Correction Proof',
        detail:
          conditionalAnswers.correction_proof === 'supporting_doc'
            ? 'Conditional: Documentary proof (Gazette / Birth / Class 10th) supporting requested change + copy of existing PAN if available.'
            : 'Conditional: Copy of existing PAN if available + Aadhaar matching corrected details.',
        kind: 'conditional',
        done: hasValidVaultDoc(['doc-existing-pan']),
      });
    } else if (panType === 'reprint') {
      items.push({
        id: 'pan-reprint-ref',
        title: 'Existing PAN Reference & Address Match Check',
        detail: 'Conditional: Reprint applies only when no demographic changes are required and existing communication address matches.',
        kind: 'conditional',
        done: hasValidVaultDoc(['doc-existing-pan']),
      });
    }

    if (panType !== 'instant_epan') {
      items.push({
        id: 'pan-photo-sign',
        title: 'Passport Photographs, Signature Scan & Applicable Portal Fee',
        detail: 'Required for Protean / UTIITSL scan-based or physical submission; Instant e-PAN is free for eligible users on incometax.gov.in.',
        kind: 'conditional',
        done: false,
      });
    }

    if (isMinor) {
      items.push({
        id: 'pan-minor-kyc',
        title: 'Representative Assessee (Parent / Guardian) KYC Documents',
        detail: 'Conditional: Mandatory when the PAN applicant is under 18 years of age.',
        kind: 'conditional',
        done: false,
      });
    }

    return items;
  }

  if (serviceId === 'dl') {
    const stage = answers.dl_stage || 'learner';
    const vehicle = answers.vehicle_class || 'mcwg_lmv';
    const age = answers.age_bracket || 'age_18_39';
    const kycReady =
      answers.kyc_docs === 'available' ||
      (hasValidVaultDoc(['doc-birth-cert', 'doc-class10-cert', 'doc-school-leaving', 'doc-existing-passport', 'doc-aadhaar']) &&
        hasValidVaultDoc(['doc-aadhaar', 'doc-voter-id', 'doc-ration-card', 'doc-utility-bill', 'doc-rent-agreement', 'doc-existing-passport']));

    const items: ChecklistItem[] = [
      {
        id: 'dl-age-addr',
        title: 'Age & Present Address Proof',
        detail: `Prescribed identity/age/address proof for Sarathi application in ${locationLabel}.`,
        kind: 'required',
        done: kycReady,
      },
      {
        id: 'dl-form1',
        title: 'Form 1 (Physical Fitness Self-Declaration)',
        detail: 'Standard self-declaration completed during Sarathi Parivahan application.',
        kind: 'required',
        done: false,
      },
    ];

    if (age === 'age_40_plus' || vehicle === 'transport') {
      items.push({
        id: 'dl-form1a',
        title: 'Form 1A Medical Certificate (Registered Medical Practitioner)',
        detail: 'Conditional: Required when applicant is 40+ years or applying for a Transport/Commercial licence.',
        kind: 'conditional',
        done: false,
      });
    }

    if (age === 'age_16_17' && vehicle === 'mcwog') {
      items.push({
        id: 'dl-parent-consent',
        title: 'Written Consent from Parent / Guardian',
        detail: 'Conditional: Mandatory for ages 16–17 applying for gearless two-wheeler (<=50cc).',
        kind: 'conditional',
        done: false,
      });
    }

    if (stage === 'permanent') {
      items.push({
        id: 'dl-valid-ll',
        title: 'Valid Learner Licence (Held 30+ Days, Within 6 Months)',
        detail: 'Conditional: Mandatory prerequisite before Permanent DL driving skill test at RTO/RLA.',
        kind: 'conditional',
        done: conditionalAnswers.ll_status === 'valid_ll' || hasValidVaultDoc(['doc-existing-dl']),
      });
      items.push({
        id: 'dl-vehicle-docs',
        title: 'Road-Worthy Vehicle RC, Insurance & PUC for Driving Test',
        detail: 'Conditional: Bring matching class vehicle to the RTO/RLA test track.',
        kind: 'conditional',
        done: false,
      });
    } else if (stage === 'renewal') {
      items.push({
        id: 'dl-old-dl',
        title: 'Existing / Expired Driving Licence Details',
        detail: 'Conditional: Required for Renewal service on Sarathi Parivahan.',
        kind: 'conditional',
        done: hasValidVaultDoc(['doc-existing-dl']),
      });
    } else if (stage === 'duplicate') {
      items.push({
        id: 'dl-dup-fir',
        title: 'Lost/Damaged DL Affidavit & Police Report / FIR (if stolen/lost)',
        detail: 'Conditional: Required when requesting a Duplicate Driving Licence on Sarathi.',
        kind: 'conditional',
        done: false,
      });
    } else {
      items.push({
        id: 'dl-ll-test',
        title: 'Road Safety Tutorial & Learner Licence Sign Test',
        detail: 'Conditional: Completed online or at RTO/RLA for Learner Licence issuance.',
        kind: 'conditional',
        done: false,
      });
    }

    return items;
  }

  // Passport
  const pType = answers.passport_type || 'fresh';
  const appCat = answers.applicant_category || 'adult';
  const speed = answers.scheme_speed || 'normal';
  const docsReady = answers.docs_ready === 'available';
  const addressVaultReady = hasValidVaultDoc(['doc-aadhaar', 'doc-utility-bill', 'doc-voter-id', 'doc-ration-card', 'doc-rent-agreement']);
  const dobVaultReady = hasValidVaultDoc(['doc-birth-cert', 'doc-class10-cert', 'doc-school-leaving', 'doc-aadhaar']);
  const isMatric = answers.education_ecr !== 'below_10th';
  const prevPassportReady = conditionalAnswers.prev_passport === 'available' || hasValidVaultDoc(['doc-existing-passport']);

  const items: ChecklistItem[] = [
    {
      id: 'psp-address',
      title: `Present Address Proof (${locationLabel})`,
      detail: 'Valid proof of current residential address per official Passport Seva document advisor.',
      kind: 'required',
      done: docsReady || addressVaultReady,
    },
    {
      id: 'psp-dob',
      title: 'Date of Birth Proof',
      detail: 'Accepted DOB proof per Passport Seva (Birth Certificate / Matriculation Certificate / prescribed ID).',
      kind: 'required',
      done: docsReady || dobVaultReady,
    },
    {
      id: 'psp-ecr',
      title: isMatric ? 'Class 10th / Non-ECR Qualification Proof' : 'ECR Category Acknowledgement',
      detail: isMatric
        ? 'Conditional: Matriculation or higher eligible Non-ECR proof avoids ECR stamping.'
        : 'Conditional: Without Class 10th or alternate Non-ECR eligibility, ECR rules apply.',
      kind: 'conditional',
      done: isMatric && hasValidVaultDoc(['doc-class10-cert']),
    },
    {
      id: 'psp-arn',
      title: isHP
        ? 'Passport Seva ARN Receipt & RPO Shimla PSK/POPSK Appointment'
        : 'Passport Seva ARN Receipt & Regional PSK Appointment',
      detail: 'Print or carry digital appointment confirmation to the biometric counter.',
      kind: 'required',
      done: false,
    },
  ];

  if (pType === 'reissue') {
    items.push({
      id: 'psp-old-booklet',
      title: 'Previous Passport Booklet (or Police Report / FIR if Lost/Damaged)',
      detail: 'Conditional: Mandatory for Passport Re-issue applications.',
      kind: 'conditional',
      done: prevPassportReady,
    });
  }

  if (appCat === 'minor') {
    items.push({
      id: 'psp-minor-annexure',
      title: 'Minor Consent Declaration (Annexure D) & Parents Passport/ID Copies',
      detail: 'Conditional: Mandatory when applicant is below 18 years of age.',
      kind: 'conditional',
      done: false,
    });
  }

  if (speed === 'tatkaal') {
    items.push({
      id: 'psp-tatkaal-docs',
      title: 'Prescribed Tatkaal Verification Documents',
      detail: 'Conditional: Confirm eligible Tatkaal identity documents directly on passportindia.gov.in before booking.',
      kind: 'conditional',
      done: conditionalAnswers.tatkaal_ready === 'ready',
    });
  }

  return items;
}

export function buildWarnings(
  serviceId: ServiceId,
  stateName: string,
  districtName: string,
  answers: Record<string, string>,
  conditionalAnswers: Record<string, string> = {}
): WarningItem[] {
  const isHP = isRegionVerified(stateName);
  const isSupported = isSupportedServiceState(stateName);
  const stateRule = isSupported ? STATE_SERVICE_RULES[stateName as SupportedStateName] : undefined;
  const warnings: WarningItem[] = [];

  if (!isSupported && SERVICES[serviceId].category === 'state') {
    warnings.push({
      id: `w-unverified-${serviceId}`,
      severity: 'high',
      badgeText: 'Coverage Coming Soon',
      title: `State Requirements Pending Verification for ${stateName}`,
      description: `${COVERAGE_COMING_SOON_MESSAGE} State/district portal rules, fee schedules, and office procedures for ${stateName} have not yet been verified.`,
      howToAvoid: UNVERIFIED_CONFIRM_NOTE,
    });
  }

  if (serviceId === 'income') {
    if (answers.residence_proof === 'not_available') {
      warnings.push({
        id: 'w-inc-res-missing',
        severity: 'high',
        badgeText: 'Missing prerequisite',
        title: 'Residence Proof Not Yet Available',
        description: `Submitting an Income Certificate request in ${isSupported ? districtName : stateName} without valid district residence proof can cause application return during revenue scrutiny.`,
        howToAvoid: 'Arrange Ration Card, Voter ID, Aadhaar, or utility bill showing current residence before filing.',
      });
    }

    if (answers.income_affidavit === 'not_available') {
      warnings.push({
        id: 'w-inc-aff-missing',
        severity: 'high',
        badgeText: 'Missing prerequisite',
        title: 'Family Income Affidavit / Self-Declaration Not Ready',
        description:
          'Revenue authorities require an affidavit/self-declaration stating annual family income from all known sources; omitting income sources may delay approval.',
        howToAvoid:
          'Prepare the self-declaration listing all active family income sources accurately and confirm any local format with the Tehsil or service centre.',
      });
    }

    if (answers.purpose === 'ews') {
      warnings.push({
        id: 'w-inc-ews',
        severity: 'caution',
        badgeText: 'Conditional check',
        title: 'EWS Eligibility Has Separate Asset Norms',
        description:
          'Standard Income Certificates do not automatically verify EWS residential/agricultural land limits.',
        howToAvoid: 'Confirm EWS-specific certificate requirements with your Tehsil office before applying.',
      });
    }

    warnings.push({
      id: 'w-inc-process',
      severity: 'tip',
      badgeText: 'Verification guidance',
      title: 'Declare All Known Income Sources & Keep Local Verification Consistent',
      description: stateRule
        ? `${stateRule.portalName} (${districtName}): ${stateRule.incomeRuleSummary}`
        : 'Confirm state-specific revenue inquiry steps with your local Tehsil/Revenue department.',
      howToAvoid:
        answers.income_source === 'salary'
          ? 'Keep salary slips/employer certificate ready if requested during revenue verification.'
          : 'Keep relevant supporting occupation or land records handy if requested during field verification.',
    });

    return warnings;
  }

  if (serviceId === 'caste') {
    const category = answers.category_type || 'sc';
    const categoryLabel =
      category === 'sc' ? 'Scheduled Caste (SC)' : category === 'st' ? 'Scheduled Tribe (ST)' : 'OBC';

    if (answers.supporting_evidence === 'not_available') {
      warnings.push({
        id: 'w-cst-evidence-missing',
        severity: 'high',
        badgeText: 'Missing supporting proof',
        title: `${categoryLabel} Supporting Evidence Not Available`,
        description: `Revenue and Tehsil verification for ${categoryLabel} in ${isSupported ? districtName : stateName} relies on supporting community, family, or Parivar Register records. Submitting without supporting evidence may delay verification or lead to return.`,
        howToAvoid:
          'Collect Parivar Register extract, community/employer/Panchayat record, or existing family caste record before uploading.',
      });
    }

    if (answers.residence_proof === 'not_available') {
      warnings.push({
        id: 'w-cst-residence-missing',
        severity: 'high',
        badgeText: 'Missing prerequisite',
        title: 'Residence Proof Not Yet Available',
        description: 'Permanent domicile/residence verification is needed to establish district jurisdiction.',
        howToAvoid: 'Keep valid district address proof ready before submitting.',
      });
    }

    if (category === 'obc_ncl' && conditionalAnswers.obc_income === 'needs_income') {
      warnings.push({
        id: 'w-cst-obc-income',
        severity: 'caution',
        badgeText: 'OBC requirement',
        title: 'OBC Non-Creamy Layer Requires Income Verification',
        description:
          'For OBC Non-Creamy Layer certificates, family income verification is needed to assess creamy-layer status.',
        howToAvoid: 'Obtain or attach a valid Income Certificate alongside your OBC application.',
      });
    }

    if (answers.usage_scope === 'central') {
      warnings.push({
        id: 'w-cst-central-format',
        severity: 'caution',
        badgeText: 'Format check',
        title: 'Check State vs Central Certificate Format',
        description:
          'Central employment or admissions often specify Central format wording rather than state-only format.',
        howToAvoid: 'Confirm the format option when submitting through your state citizen portal.',
      });
    }

    warnings.push({
      id: 'w-cst-tip',
      severity: 'tip',
      badgeText: 'Process note',
      title: `${categoryLabel} Verification Sequence`,
      description: stateRule
        ? `${stateRule.portalName} (${districtName}): ${stateRule.casteRuleSummary}`
        : UNVERIFIED_CONFIRM_NOTE,
    });

    return warnings;
  }

  if (serviceId === 'pan') {
    const panType = answers.pan_type || 'fresh_pan';
    const hasExisting = conditionalAnswers.existing_pan_check === 'has_existing';

    if ((panType === 'fresh_pan' || panType === 'instant_epan') && hasExisting) {
      warnings.push({
        id: 'w-pan-duplicate',
        severity: 'high',
        badgeText: 'Duplicate PAN risk',
        title: 'Already Have a PAN? Do Not Apply for a Fresh PAN',
        description:
          'Holding more than one PAN is prohibited under Section 272B of the Income Tax Act and can attract a statutory penalty. Instant e-PAN is also strictly for citizens without an existing PAN.',
        howToAvoid:
          'Switch your PAN service selection to "Correction / Update" (to change details) or "Reprint" (if your existing card was lost/damaged).',
      });
    }

    if (panType === 'instant_epan' && (answers.aadhaar_available !== 'available' || answers.applicant_age === 'minor')) {
      warnings.push({
        id: 'w-pan-epan-elig',
        severity: 'caution',
        badgeText: 'Eligibility check',
        title: 'Instant e-PAN Eligibility Conditions',
        description:
          'Instant e-PAN on incometax.gov.in requires an adult applicant with an active Aadhaar-linked mobile number for OTP.',
        howToAvoid:
          'If Aadhaar OTP is unavailable or the applicant is a minor, apply via Protean or UTIITSL instead.',
      });
    }

    if (answers.dob_proof === 'not_available') {
      warnings.push({
        id: 'w-pan-dob-missing',
        severity: 'caution',
        badgeText: 'Missing document',
        title: 'Date of Birth Proof Not Ready',
        description: 'Name and Date of Birth discrepancies between proof documents and application can delay PAN issuance.',
        howToAvoid: 'Verify exact character-by-character match across your DOB document and application form.',
      });
    }

    warnings.push({
      id: 'w-pan-fee-note',
      severity: 'tip',
      badgeText: 'Official portal tip',
      title: 'Use Official Income Tax / Protean / UTIITSL Portals Only',
      description:
        'Instant e-PAN for eligible users is free on incometax.gov.in; Protean/UTIITSL fees vary across correction, reprint, and domestic vs foreign dispatch.',
    });

    return warnings;
  }

  if (serviceId === 'dl') {
    const stage = answers.dl_stage || 'learner';
    const vehicle = answers.vehicle_class || 'mcwg_lmv';
    const age = answers.age_bracket || 'age_18_39';

    if (age === 'age_16_17' && vehicle !== 'mcwog') {
      warnings.push({
        id: 'w-dl-age-ineligible',
        severity: 'high',
        badgeText: 'Age eligibility issue',
        title: 'Minimum Age Not Met for Selected Vehicle Category',
        description:
          vehicle === 'transport'
            ? 'Transport/Commercial licences generally require a minimum age of 20 years.'
            : 'Geared motorcycles and Light Motor Vehicles (LMV) require a minimum age of 18 years; ages 16–17 are restricted to gearless motorcycles up to 50cc with guardian consent.',
        howToAvoid: 'Adjust vehicle class to gearless <=50cc (with guardian consent) or apply once eligible age is reached.',
      });
    }

    if (stage === 'permanent' && conditionalAnswers.ll_status === 'no_or_expired_ll') {
      warnings.push({
        id: 'w-dl-ll-missing',
        severity: 'high',
        badgeText: 'Prerequisite missing',
        title: 'Valid Learner Licence Required Before Permanent DL',
        description:
          'A Permanent DL cannot be issued without holding a valid Learner Licence for at least 30 days. Expired Learner Licences cannot be renewed and require a fresh LL application.',
        howToAvoid: 'Apply for a Learner Licence on Sarathi Parivahan first and wait 30 days before scheduling the DL track test.',
      });
    }

    if (age === 'age_40_plus' || vehicle === 'transport') {
      warnings.push({
        id: 'w-dl-form1a',
        severity: 'caution',
        badgeText: 'Medical requirement',
        title: 'Form 1A Medical Certificate Required for Your Selection',
        description:
          'While younger non-transport applicants only need Form 1 self-declaration, applicants aged 40+ or applying for transport categories must submit Form 1A signed by a registered medical practitioner.',
        howToAvoid: 'Download Form 1A from Sarathi and get it certified before booking your slot.',
      });
    }

    if (answers.kyc_docs === 'not_available') {
      warnings.push({
        id: 'w-dl-kyc-missing',
        severity: 'caution',
        badgeText: 'Missing document',
        title: 'Age & Address Proofs Not Ready',
        description: 'Sarathi applications cannot proceed cleanly without valid age and address documentation.',
        howToAvoid: 'Prepare valid age/address documents before starting on sarathi.parivahan.gov.in.',
      });
    }

    warnings.push({
      id: 'w-dl-portal-note',
      severity: 'tip',
      badgeText: 'Official portal tip',
      title: 'Check Exact Fees on Sarathi / State Transport Portal',
      description: isHP
        ? `Confirm ${districtName} RTO/RLA slot availability and exact LL/DL/Smart-Card fees on sarathi.parivahan.gov.in or himachal.nic.in/transport/.`
        : 'Confirm state-specific Sarathi fee components and contactless e-KYC availability on sarathi.parivahan.gov.in.',
    });

    return warnings;
  }

  // Passport
  const pType = answers.passport_type || 'fresh';
  const appCat = answers.applicant_category || 'adult';
  const speed = answers.scheme_speed || 'normal';

  if (pType === 'reissue' && conditionalAnswers.prev_passport === 'not_available') {
    warnings.push({
      id: 'w-psp-prev-missing',
      severity: 'high',
      badgeText: 'Re-issue requirement',
      title: 'Previous Passport or Loss Police Report Missing',
      description:
        'Passport Re-issue requires your existing passport booklet (or an official police report/FIR and prescribed annexure if lost/damaged).',
      howToAvoid: 'Locate your previous passport or complete the required police report before PSK visit.',
    });
  }

  if (speed === 'tatkaal' && conditionalAnswers.tatkaal_ready === 'unsure') {
    warnings.push({
      id: 'w-psp-tatkaal',
      severity: 'caution',
      badgeText: 'Tatkaal check',
      title: 'Verify Tatkaal Document Eligibility Before Fee Payment',
      description:
        'Tatkaal applications require specific matching verification documents and are subject to RPO scrutiny.',
      howToAvoid: 'Review the Passport Seva Document Advisor on passportindia.gov.in or switch to Normal scheme if unsure.',
    });
  }

  if (answers.docs_ready === 'not_available') {
    warnings.push({
      id: 'w-psp-docs-missing',
      severity: 'high',
      badgeText: 'Missing document',
      title: 'Address & Date of Birth Proofs Not Ready',
      description: 'Original address and DOB proofs are checked at the PSK/POPSK biometric appointment.',
      howToAvoid: 'Arrange originals and self-attested copies before booking your appointment.',
    });
  }

  if (appCat === 'minor') {
    warnings.push({
      id: 'w-psp-minor',
      severity: 'caution',
      badgeText: 'Minor rules',
      title: 'Minor Passport Requires Parent Consent Annexure',
      description: 'Applications for minors require Annexure D / guardian declarations and parents’ ID/passport details.',
      howToAvoid: 'Keep parents’ original ID/passports and signed declarations ready for the PSK appointment.',
    });
  }

  if (answers.education_ecr === 'below_10th') {
    warnings.push({
      id: 'w-psp-ecr',
      severity: 'tip',
      badgeText: 'ECR check',
      title: 'ECR vs Non-ECR Status Note',
      description:
        'Without Class 10th pass or another eligible Non-ECR criterion listed on Passport Seva, the passport is issued under ECR category.',
    });
  }

  warnings.push({
    id: 'w-psp-fee-calc',
    severity: 'tip',
    badgeText: 'Official fee check',
    title: 'Confirm Current Fee via Official Passport Seva Fee Calculator',
    description: isHP
      ? `All 12 districts of Himachal Pradesh (including ${districtName}) fall under RPO Shimla. Confirm exact fee for ${appCat} ${pType} (${speed}) at passportindia.gov.in before paying.`
      : `Confirm exact fee for ${appCat} ${pType} (${speed}) and your RPO/PSK jurisdiction at passportindia.gov.in.`,
  });

  return warnings;
}

export function buildRoadmapSteps(
  serviceId: ServiceId,
  stateName: string,
  districtName: string,
  answers: Record<string, string> = {},
  conditionalAnswers: Record<string, string> = {}
): RoadmapStep[] {
  const isHP = isRegionVerified(stateName);
  const isSupported = isSupportedServiceState(stateName);
  const stateRule = isSupported ? STATE_SERVICE_RULES[stateName as SupportedStateName] : undefined;
  const districts = getDistrictsForRegion(stateName);
  const dist = districts.find((d) => d.name === districtName);

  if (serviceId === 'income') {
    if (!isSupported || !stateRule) {
      return [
        {
          stepNumber: 1,
          title: `Confirm State Revenue Requirements (${stateName})`,
          dayBadge: 'Coverage Coming Soon',
          badgeStyle: 'neutral',
          circleStyle: 'success-tint',
          description: `${COVERAGE_COMING_SOON_MESSAGE} ${UNVERIFIED_CONFIRM_NOTE}`,
        },
        {
          stepNumber: 2,
          title: 'Prepare Residence Proof & Family Income Declaration',
          dayBadge: 'Preparation',
          badgeStyle: 'primary',
          circleStyle: 'primary',
          description: 'Confirm accepted local residence proof, income affidavit format, and occupation evidence with your state Tehsil/Revenue portal.',
        },
        {
          stepNumber: 3,
          title: 'Submit Through Official State Portal / Service Centre',
          dayBadge: 'Submission',
          badgeStyle: 'neutral',
          circleStyle: 'navy',
          description: 'Submit the application through your official state revenue portal and retain the acknowledgment number.',
        },
        {
          stepNumber: 4,
          title: 'Revenue Field Inquiry & Certificate Download',
          dayBadge: 'Check portal timeline',
          badgeStyle: 'success',
          circleStyle: 'navy',
          description: 'Processing time varies by state and local inquiry; track status with your issuing authority.',
        },
      ];
    }

    return [
      {
        stepNumber: 1,
        title: 'Gather Residence Proof, Income Affidavit & Occupation Proof',
        dayBadge: 'Preparation',
        badgeStyle: 'success',
        circleStyle: 'success-tint',
        description: `Prepare district residence proof for ${districtName}, an affidavit/self-declaration stating family income from all known sources, and occupation proof (${answers.income_source || 'salary'}) where applicable.`,
      },
      {
        stepNumber: 2,
        title: `Submit Application on ${stateRule.portalName}`,
        dayBadge: 'Online filing',
        badgeStyle: 'primary',
        circleStyle: 'primary',
        description: `${stateRule.incomeRuleSummary} ${stateRule.feeNote}`,
        officialUrl: stateRule.portalUrl,
        officialLabel: `Open ${stateRule.portalName}`,
      },
      {
        stepNumber: 3,
        title: 'Local Revenue / Field Verification',
        dayBadge: 'Field check',
        badgeStyle: 'neutral',
        circleStyle: 'navy',
        description: `Application routes to ${dist?.tehsil || stateRule.issuingAuthority} for residence and family income verification.`,
      },
      {
        stepNumber: 4,
        title: 'Tehsildar / SDM Approval & Digital Download',
        dayBadge: 'Check portal status',
        badgeStyle: 'success',
        circleStyle: 'navy',
        description: `Once approved by ${dist?.tehsil || stateRule.issuingAuthority}, download the digitally signed certificate from ${stateRule.portalName}.`,
        officialUrl: stateRule.portalUrl,
        officialLabel: `Track on ${stateRule.portalName}`,
      },
    ];
  }

  if (serviceId === 'caste') {
    const cat = answers.category_type === 'st' ? 'ST' : answers.category_type === 'obc_ncl' ? 'OBC' : 'SC';
    if (!isSupported || !stateRule) {
      return [
        {
          stepNumber: 1,
          title: `Verify ${cat} Certificate Rules in ${stateName}`,
          dayBadge: 'Coverage Coming Soon',
          badgeStyle: 'neutral',
          circleStyle: 'success-tint',
          description: `${COVERAGE_COMING_SOON_MESSAGE} ${UNVERIFIED_CONFIRM_NOTE}`,
        },
        {
          stepNumber: 2,
          title: `Collect ${cat}-Specific Supporting Evidence`,
          dayBadge: 'Preparation',
          badgeStyle: 'primary',
          circleStyle: 'primary',
          description:
            cat === 'OBC'
              ? 'Gather residence proof, OBC community proof, and family income proof for Non-Creamy Layer verification.'
              : `Gather residence proof and ${cat} community/lineage supporting proof.`,
        },
        {
          stepNumber: 3,
          title: 'Submit via Official State Portal / Revenue Office',
          dayBadge: 'Submission',
          badgeStyle: 'neutral',
          circleStyle: 'navy',
          description: 'Confirm State vs Central format and pay official state charges.',
        },
        {
          stepNumber: 4,
          title: 'Revenue Verification & Approval',
          dayBadge: 'Check portal timeline',
          badgeStyle: 'success',
          circleStyle: 'navy',
          description: 'Track application progress through your local Tehsildar / SDM office.',
        },
      ];
    }

    if (!isHP) {
      return [
        {
          stepNumber: 1,
          title: `Prepare ${cat} Residence & Supporting Evidence (${stateName})`,
          dayBadge: 'Preparation',
          badgeStyle: 'success',
          circleStyle: 'success-tint',
          description: stateRule.casteRuleSummary,
        },
        {
          stepNumber: 2,
          title: `Submit ${cat} Application on ${stateRule.portalName}`,
          dayBadge: 'Online filing',
          badgeStyle: 'primary',
          circleStyle: 'primary',
          description: `Apply under ${stateRule.issuingAuthority} specifying ${answers.usage_scope === 'central' ? 'Central' : 'State'} certificate format.`,
          officialUrl: stateRule.portalUrl,
          officialLabel: `Open ${stateRule.portalName}`,
        },
        {
          stepNumber: 3,
          title: 'Revenue / Community Scrutiny',
          dayBadge: 'Field check',
          badgeStyle: 'neutral',
          circleStyle: 'navy',
          description: `Local revenue verification in ${districtName} confirms residence continuity and ${cat} category records.`,
        },
        {
          stepNumber: 4,
          title: 'Authority Approval & Digital Download',
          dayBadge: 'Check portal status',
          badgeStyle: 'success',
          circleStyle: 'navy',
          description: `Download the digitally signed ${cat} certificate once approved via ${stateRule.portalName}.`,
          officialUrl: stateRule.portalUrl,
          officialLabel: `Track on ${stateRule.portalName}`,
        },
      ];
    }

    return [
      {
        stepNumber: 1,
        title: `Prepare ${cat} Residence & Supporting Evidence`,
        dayBadge: 'Preparation',
        badgeStyle: 'success',
        circleStyle: 'success-tint',
        description:
          cat === 'OBC'
            ? 'Collect Himachal residence proof, OBC supporting community/lineage proof, and family Income Certificate for Non-Creamy Layer verification.'
            : `Collect Himachal residence proof and ${cat} supporting community/lineage/Parivar Register proof (do not mix OBC income rules).`,
      },
      {
        stepNumber: 2,
        title: `Submit ${cat} Application on HimSeva`,
        dayBadge: 'Online filing',
        badgeStyle: 'primary',
        circleStyle: 'primary',
        description: `Apply under Revenue Department (${cat === 'OBC' ? 'OBC Certificate' : 'Caste SC/ST Certificate'}) on himseva.hp.gov.in specifying ${answers.usage_scope === 'central' ? 'Central' : 'State'} usage.`,
        officialUrl: OFFICIAL_PORTALS.himseva,
        officialLabel: 'Open HimSeva Portal',
      },
      {
        stepNumber: 3,
        title: 'Patwari & Local Revenue Scrutiny',
        dayBadge: 'Field check',
        badgeStyle: 'neutral',
        circleStyle: 'navy',
        description: `Local Patwari in ${districtName} verifies residence and ${cat} category records.`,
      },
      {
        stepNumber: 4,
        title: 'Tehsildar / SDM Digital Signature',
        dayBadge: 'Check portal status',
        badgeStyle: 'success',
        circleStyle: 'navy',
        description: `Download the digitally signed ${cat} certificate once approved by ${dist?.tehsil || 'Tehsildar / SDM'}.`,
        officialUrl: OFFICIAL_PORTALS.himseva,
        officialLabel: 'Track on HimSeva',
      },
    ];
  }

  if (serviceId === 'pan') {
    const panType = answers.pan_type || 'fresh_pan';
    if (panType === 'instant_epan') {
      return [
        {
          stepNumber: 1,
          title: 'Confirm No Existing PAN & Aadhaar OTP Readiness',
          dayBadge: 'Pre-check',
          badgeStyle: 'success',
          circleStyle: 'success-tint',
          description: 'Instant e-PAN is only for eligible individuals who do not hold an existing PAN and have Aadhaar-linked OTP active.',
        },
        {
          stepNumber: 2,
          title: 'Open Instant e-PAN on Income Tax Portal',
          dayBadge: 'Free portal step',
          badgeStyle: 'primary',
          circleStyle: 'primary',
          description: 'Visit incometax.gov.in -> Quick Links -> Instant e-PAN -> Get New e-PAN and complete Aadhaar e-KYC.',
          officialUrl: OFFICIAL_PORTALS.incomeTax,
          officialLabel: 'Open Income Tax Portal',
        },
        {
          stepNumber: 3,
          title: 'Validate Details & Submit Request',
          dayBadge: 'No fee',
          badgeStyle: 'neutral',
          circleStyle: 'navy',
          description: 'Verify fetched Aadhaar particulars and confirm acknowledgment number.',
        },
        {
          stepNumber: 4,
          title: 'Check Status & Download e-PAN PDF',
          dayBadge: 'Check portal status',
          badgeStyle: 'success',
          circleStyle: 'navy',
          description: 'Download digitally signed e-PAN from the Check Status / Download e-PAN section on incometax.gov.in.',
          officialUrl: OFFICIAL_PORTALS.incomeTax,
          officialLabel: 'Download on Income Tax Portal',
        },
      ];
    }

    return [
      {
        stepNumber: 1,
        title:
          panType === 'correction' || panType === 'reprint'
            ? 'Verify Existing PAN Details & Supporting Documents'
            : 'Confirm No Prior PAN Allotment & Match ID/DOB',
        dayBadge: 'Pre-check',
        badgeStyle: 'success',
        circleStyle: 'success-tint',
        description:
          conditionalAnswers.existing_pan_check === 'has_existing'
            ? 'Because a prior PAN exists, proceed via Correction or Reprint instead of Fresh PAN.'
            : 'Confirm name, date of birth, and address spelling match across Aadhaar and supporting proofs.',
      },
      {
        stepNumber: 2,
        title:
          panType === 'correction'
            ? 'Submit PAN Change/Correction Request'
            : panType === 'reprint'
              ? 'Submit Reprint of PAN Card Request'
              : 'Submit New PAN Application via Authorized Portal',
        dayBadge: 'Authorized portal',
        badgeStyle: 'primary',
        circleStyle: 'primary',
        description:
          'Access authorized Protean / UTIITSL PAN services linked from the official Income Tax India portal and check applicable e-KYC or dispatch fees.',
        officialUrl: OFFICIAL_PORTALS.incomeTax,
        officialLabel: 'Visit Income Tax Portal',
      },
      {
        stepNumber: 3,
        title: 'Complete e-KYC / Document Upload & Payment',
        dayBadge: 'Save acknowledgment',
        badgeStyle: 'neutral',
        circleStyle: 'navy',
        description: 'Complete OTP e-Sign or upload scanned proofs and save the 15-digit acknowledgment number.',
      },
      {
        stepNumber: 4,
        title: 'Track Status & Receive e-PAN / Physical Card',
        dayBadge: 'Variable timeline',
        badgeStyle: 'success',
        circleStyle: 'navy',
        description: 'Track processing using your acknowledgment number; timeline depends on e-KYC vs physical verification.',
      },
    ];
  }

  if (serviceId === 'dl') {
    const stage = answers.dl_stage || 'learner';
    const rtoText = isHP && dist ? `${dist.rto}` : `your ${stateName} RTO/RLA`;

    if (stage === 'permanent') {
      return [
        {
          stepNumber: 1,
          title: 'Confirm Valid Learner Licence (30+ Days Held)',
          dayBadge: 'Prerequisite',
          badgeStyle: 'success',
          circleStyle: 'success-tint',
          description: 'Ensure your LL was issued at least 30 days ago and has not exceeded its 6-month validity.',
        },
        {
          stepNumber: 2,
          title: 'Apply for Permanent DL & Pay Test/Issue Fees on Sarathi',
          dayBadge: 'Online filing',
          badgeStyle: 'primary',
          circleStyle: 'primary',
          description: `Select ${stateName} and ${rtoText} on sarathi.parivahan.gov.in; upload Form 1A only if age 40+ or transport category.`,
          officialUrl: OFFICIAL_PORTALS.sarathi,
          officialLabel: 'Open Sarathi Parivahan',
        },
        {
          stepNumber: 3,
          title: `Appear for Driving Skill Test (${rtoText})`,
          dayBadge: 'Track slot',
          badgeStyle: 'neutral',
          circleStyle: 'navy',
          description: 'Attend scheduled slot with original LL, booking receipt, and insured road-worthy vehicle.',
        },
        {
          stepNumber: 4,
          title: 'DL Approval & Smart Card Dispatch',
          dayBadge: 'Check Sarathi status',
          badgeStyle: 'success',
          circleStyle: 'navy',
          description: 'Track approval and dispatch via Sarathi / DigiLocker; check HP Transport links where needed.',
          officialUrl: isHP ? OFFICIAL_PORTALS.hpTransport : OFFICIAL_PORTALS.sarathi,
          officialLabel: isHP ? 'HP Transport Portal' : 'Sarathi Portal',
        },
      ];
    }

    if (stage === 'renewal' || stage === 'duplicate') {
      return [
        {
          stepNumber: 1,
          title: stage === 'renewal' ? 'Check DL Expiry & Medical Rule' : 'Arrange Lost/Damaged Affidavit / FIR',
          dayBadge: 'Preparation',
          badgeStyle: 'success',
          circleStyle: 'success-tint',
          description:
            stage === 'renewal'
              ? 'Verify grace period / late penalty rules and whether Form 1A applies (age 40+ or transport).'
              : 'Prepare police report/FIR (if lost or stolen) or damaged card details.',
        },
        {
          stepNumber: 2,
          title: `Apply via "Services on DL" on Sarathi`,
          dayBadge: 'Online filing',
          badgeStyle: 'primary',
          circleStyle: 'primary',
          description: `Select ${stateName} and ${rtoText}, choose ${stage === 'renewal' ? 'Renewal of DL' : 'Issue of Duplicate DL'}, and check fee schedule.`,
          officialUrl: OFFICIAL_PORTALS.sarathi,
          officialLabel: 'Open Sarathi Parivahan',
        },
        {
          stepNumber: 3,
          title: 'Fee Payment & Document Verification',
          dayBadge: 'Portal / RTO',
          badgeStyle: 'neutral',
          circleStyle: 'navy',
          description: 'Complete online payment and visit RTO/RLA if contactless e-KYC does not exempt physical verification.',
        },
        {
          stepNumber: 4,
          title: 'Track Approval & Dispatch',
          dayBadge: 'Check portal status',
          badgeStyle: 'success',
          circleStyle: 'navy',
          description: 'Download virtual DL once approved or await smart-card dispatch.',
        },
      ];
    }

    // Learner Licence default
    return [
      {
        stepNumber: 1,
        title: 'Verify Age Eligibility & Prepare Form 1 / Proofs',
        dayBadge: 'Pre-check',
        badgeStyle: 'success',
        circleStyle: 'success-tint',
        description: 'Confirm minimum age matches selected vehicle class and keep Age & Address proofs ready.',
      },
      {
        stepNumber: 2,
        title: 'Apply for Learner Licence on Sarathi Parivahan',
        dayBadge: 'Online filing',
        badgeStyle: 'primary',
        circleStyle: 'primary',
        description: `Select ${stateName} (${rtoText}) on sarathi.parivahan.gov.in and confirm exact LL fee on the portal.`,
        officialUrl: OFFICIAL_PORTALS.sarathi,
        officialLabel: 'Open Sarathi Parivahan',
      },
      {
        stepNumber: 3,
        title: 'Complete Safety Tutorial & Road-Sign LL Test',
        dayBadge: 'LL Test',
        badgeStyle: 'neutral',
        circleStyle: 'navy',
        description: 'Take the online contactless test (if eligible via Aadhaar) or attend the RTO/RLA test counter.',
      },
      {
        stepNumber: 4,
        title: 'Hold LL for 30+ Days Before Permanent DL',
        dayBadge: 'Wait 30 days',
        badgeStyle: 'success',
        circleStyle: 'navy',
        description: 'Learner Licence stays valid for 6 months; Permanent DL test can be booked after 30 days.',
        officialUrl: isHP ? OFFICIAL_PORTALS.hpTransport : OFFICIAL_PORTALS.sarathi,
        officialLabel: isHP ? 'HP Transport Dept' : 'Sarathi Status',
      },
    ];
  }

  // Passport
  const pType = answers.passport_type === 'reissue' ? 'Re-issue' : 'Fresh';
  const appCat = answers.applicant_category === 'minor' ? 'Minor' : 'Adult';
  const speed = answers.scheme_speed === 'tatkaal' ? 'Tatkaal' : 'Normal';
  const rpoOffice = isHP && dist ? dist.passportCenter : 'Regional Passport Office (check passportindia.gov.in)';

  return [
    {
      stepNumber: 1,
      title: `Confirm Documents & Calculate Fee (${pType} · ${appCat} · ${speed})`,
      dayBadge: 'Pre-check',
      badgeStyle: 'success',
      circleStyle: 'success-tint',
      description:
        'Use the official Passport Seva Document Advisor and Fee Calculator on passportindia.gov.in to confirm current charges and exact documents.',
      officialUrl: OFFICIAL_PORTALS.passportSeva,
      officialLabel: 'Passport Seva Fee Calculator',
    },
    {
      stepNumber: 2,
      title: 'Register, Pay Fee & Book Appointment Online',
      dayBadge: 'Online booking',
      badgeStyle: 'primary',
      circleStyle: 'primary',
      description: `Submit form on passportindia.gov.in and schedule a biometric slot at ${rpoOffice}.`,
      officialUrl: OFFICIAL_PORTALS.passportSeva,
      officialLabel: 'Open Passport Seva',
    },
    {
      stepNumber: 3,
      title: `Biometric & Document Verification (${isHP ? 'RPO Shimla Jurisdiction' : 'PSK/POPSK'})`,
      dayBadge: 'PSK appointment',
      badgeStyle: 'neutral',
      circleStyle: 'navy',
      description: isHP
        ? `Attend PSK Shimla or jurisdictional POPSK for ${districtName} with ARN slip and original documents.`
        : 'Attend your scheduled PSK/POPSK appointment with ARN slip and original documents.',
    },
    {
      stepNumber: 4,
      title: 'Police Verification & Passport Dispatch',
      dayBadge: 'Variable timeline',
      badgeStyle: 'success',
      circleStyle: 'navy',
      description:
        'Processing depends on police verification and Normal/Tatkaal clearance; track real-time file status on Passport Seva.',
      officialUrl: OFFICIAL_PORTALS.passportSeva,
      officialLabel: 'Track Passport Status',
    },
  ];
}

export function getServiceMetadataForLocation(
  serviceId: ServiceId,
  stateName: string,
  districtName: string,
  answers: Record<string, string> = {},
  _conditionalAnswers: Record<string, string> = {}
): ServiceLocationMetadata {
  const svc = SERVICES[serviceId];
  const region = INDIAN_REGIONS.find((r) => r.name === stateName) || INDIAN_REGIONS[8];
  const isHP = isRegionVerified(stateName);
  const isSupported = isSupportedServiceState(stateName);
  const stateRule = isSupported ? STATE_SERVICE_RULES[stateName as SupportedStateName] : undefined;
  const districts = getDistrictsForRegion(stateName);
  const dist = districts.find((d) => d.name === districtName);

  if (serviceId === 'income' || serviceId === 'caste') {
    if (!isSupported || !stateRule) {
      return {
        auth: `${stateName} Revenue Dept (Coverage Coming Soon)`,
        fee: UNVERIFIED_CONFIRM_NOTE,
        feeStatus: 'Not verified',
        feeBreakdown: 'State-specific revenue and CSC service charges vary by state.',
        serviceCentreNote: 'Optional kiosk/CSC facilitation charges are separate from government fees.',
        portalOffice: `${stateName} State Portal (Coverage Coming Soon)`,
        timeline: UNVERIFIED_CONFIRM_NOTE,
        timelineStatus: 'Not verified',
        timelineNote: COVERAGE_COMING_SOON_MESSAGE,
        rpo: region.rpo,
        rto: 'Not verified',
        tehsil: 'Confirm local Tehsil / Revenue office',
        portal: region.portal,
        officialPortalUrl: '',
        officialPortalLabel: 'Coverage Coming Soon',
        isStateVerified: false,
        isStateSupported: false,
        coverageLabel: 'Coverage Coming Soon',
        verificationStatus: 'Not verified',
        verificationNote: COVERAGE_COMING_SOON_MESSAGE,
        lastVerifiedDate: LAST_VERIFIED_DATE,
      };
    }

    return {
      auth: dist ? dist.tehsil : stateRule.issuingAuthority,
      fee: 'Dynamic — check official portal',
      feeStatus: 'Variable; check official portal',
      feeBreakdown: stateRule.feeNote,
      serviceCentreNote: isHP
        ? 'Applying directly on HimSeva avoids optional LMK kiosk service charges.'
        : `Verify optional facilitation / Sewa Kendra charges separately on ${stateRule.portalName}.`,
      portalOffice: `${stateRule.portalName} · ${districtName}`,
      timeline: 'Dynamic — depends on field inquiry',
      timelineStatus: 'Variable; check official portal',
      timelineNote: stateRule.timelineNote,
      rpo: dist?.passportCenter || region.rpo,
      rto: dist?.rto || `${stateName} Transport`,
      tehsil: dist?.tehsil || stateRule.issuingAuthority,
      portal: region.portal,
      officialPortalUrl: stateRule.portalUrl,
      officialPortalLabel: stateRule.portalName,
      isStateVerified: isHP,
      isStateSupported: true,
      coverageLabel: 'Verified',
      verificationStatus: 'Officially verified',
      verificationNote: `Verified guidance for ${districtName}, ${stateName} via ${stateRule.portalName}.`,
      lastVerifiedDate: LAST_VERIFIED_DATE,
    };
  }

  if (serviceId === 'pan') {
    const isInstant = answers.pan_type === 'instant_epan';
    return {
      auth: isInstant ? 'Income Tax Department (Instant e-PAN)' : 'Income Tax Dept / Protean / UTIITSL',
      fee: isInstant ? 'Free (Eligible Instant e-PAN)' : 'Variable; check official portal',
      feeStatus: isInstant ? 'Officially verified' : 'Variable; check official portal',
      feeBreakdown: isInstant
        ? 'Instant e-PAN on incometax.gov.in has zero government fee for eligible Aadhaar-OTP applicants without an existing PAN.'
        : 'Protean/UTIITSL fees vary by New PAN vs Correction vs standalone Reprint and Indian vs foreign dispatch; check portal before paying.',
      serviceCentreNote: 'Optional third-party facilitation or CSC centre charges are separate from official portal fees.',
      portalOffice: 'incometax.gov.in (Protean / UTIITSL)',
      timeline: 'Variable; check official portal',
      timelineStatus: 'Variable; check official portal',
      timelineNote: 'Do not assume fixed hours; processing depends on e-KYC vs physical verification.',
      rpo: isHP && dist ? dist.passportCenter : region.rpo,
      rto: isHP && dist ? dist.rto : 'Not applicable',
      tehsil: isHP && dist ? dist.tehsil : 'Not applicable',
      portal: 'incometax.gov.in',
      officialPortalUrl: OFFICIAL_PORTALS.incomeTax,
      officialPortalLabel: 'Income Tax Portal (incometax.gov.in)',
      isStateVerified: isHP,
      isStateSupported: true,
      coverageLabel: 'Verified',
      verificationStatus: 'Officially verified',
      verificationNote: 'Central Government PAN rules apply across India.',
      lastVerifiedDate: LAST_VERIFIED_DATE,
    };
  }

  if (serviceId === 'dl') {
    const rtoLabel = dist ? dist.rto : `District RTO (${stateName})`;
    return {
      auth: rtoLabel,
      fee: 'Variable; check official portal',
      feeStatus: 'Variable; check official portal',
      feeBreakdown: 'Sarathi fees depend on vehicle class, LL vs Permanent DL vs Renewal vs Duplicate, smart-card fees, and any applicable late penalties.',
      serviceCentreNote: 'Pay official fees directly on sarathi.parivahan.gov.in; CSC/kiosk charges apply only if assisted.',
      portalOffice: `sarathi.parivahan.gov.in · ${rtoLabel}`,
      timeline: 'LL valid 6 months · DL test after 30 days',
      timelineStatus: 'Officially verified',
      timelineNote: 'Permanent DL eligibility opens 30 days after Learner Licence issuance; appointment wait varies by RTO/RLA.',
      rpo: dist ? dist.passportCenter : region.rpo,
      rto: rtoLabel,
      tehsil: dist ? dist.tehsil : 'Not verified',
      portal: 'sarathi.parivahan.gov.in',
      officialPortalUrl: OFFICIAL_PORTALS.sarathi,
      officialPortalLabel: 'Sarathi Parivahan (sarathi.parivahan.gov.in)',
      secondaryPortalUrl: isHP ? OFFICIAL_PORTALS.hpTransport : stateRule?.portalUrl,
      secondaryPortalLabel: isHP
        ? 'HP Transport Dept (himachal.nic.in/transport)'
        : stateRule
          ? stateRule.portalName
          : undefined,
      isStateVerified: isHP,
      isStateSupported: isSupported,
      coverageLabel: isSupported ? 'Verified' : 'Dynamic',
      verificationStatus: isSupported ? 'Officially verified' : 'Variable; check official portal',
      verificationNote: isSupported
        ? `Mapped to ${rtoLabel} under ${stateName} Transport & Sarathi Parivahan.`
        : 'Central Sarathi rules apply; state-specific RTO fees/contactless rules should be confirmed on Sarathi.',
      lastVerifiedDate: LAST_VERIFIED_DATE,
    };
  }

  // Passport
  const pCenter = dist ? dist.passportCenter : 'Regional Passport Office (check passportindia.gov.in)';
  return {
    auth: isHP ? `MEA · ${pCenter}` : 'Ministry of External Affairs · Passport Seva',
    fee: 'Variable; check Fee Calculator',
    feeStatus: 'Variable; check official portal',
    feeBreakdown:
      'Passport fees depend on Adult vs Minor, Fresh vs Re-issue/Lost/Damaged, 36 vs 60 pages, and Normal vs Tatkaal. Check official Fee Calculator on passportindia.gov.in.',
    serviceCentreNote: 'Official application fees are paid online on passportindia.gov.in; POPSK/CSC facilitation fees are separate if used.',
    portalOffice: `passportindia.gov.in · ${pCenter}`,
    timeline: 'Variable; check official portal',
    timelineStatus: 'Variable; check official portal',
    timelineNote: 'Appointment availability and police verification timing vary by PSK/POPSK and police jurisdiction.',
    rpo: pCenter,
    rto: dist ? dist.rto : 'Not applicable',
    tehsil: dist ? dist.tehsil : 'Not applicable',
    portal: 'passportindia.gov.in',
    officialPortalUrl: OFFICIAL_PORTALS.passportSeva,
    officialPortalLabel: 'Passport Seva (passportindia.gov.in)',
    isStateVerified: isHP,
    isStateSupported: true,
    coverageLabel: 'Verified',
    verificationStatus: svc.verificationStatus,
    verificationNote: isHP
      ? `All 12 Himachal Pradesh districts are served under RPO Shimla (${pCenter}).`
      : 'Central Passport Seva rules apply nationwide; verify your RPO jurisdiction on passportindia.gov.in.',
    lastVerifiedDate: LAST_VERIFIED_DATE,
  };
}

export const INITIAL_SAVED_APPLICATIONS: SavedApplication[] = [
  {
    id: 'app-hp-shm-inc-demo',
    refCode: 'HP-SHM-INC-2026',
    serviceId: 'income',
    stateName: 'Himachal Pradesh',
    districtName: 'Shimla',
    status: 'ready',
    currentQuestionIndex: 4,
    answers: {
      purpose: 'general',
      income_source: 'salary',
      residence_proof: 'available',
      income_affidavit: 'available',
      residence_type: 'urban',
    },
    conditionalAnswers: {},
    checklist: buildPersonalizedChecklist(
      'income',
      'Himachal Pradesh',
      'Shimla',
      {
        purpose: 'general',
        income_source: 'salary',
        residence_proof: 'available',
        income_affidavit: 'available',
        residence_type: 'urban',
      },
      {}
    ),
    completedRoadmapSteps: [],
    createdAt: '2026-12-01',
    updatedAt: '2026-12-02',
  },
  {
    id: 'app-hp-kng-cst-demo',
    refCode: 'HP-KNG-CST-2026',
    serviceId: 'caste',
    stateName: 'Himachal Pradesh',
    districtName: 'Kangra',
    status: 'draft',
    currentQuestionIndex: 2,
    answers: {
      category_type: 'sc',
      usage_scope: 'state',
      supporting_evidence: 'not_available',
      residence_proof: 'available',
    },
    conditionalAnswers: {},
    checklist: buildPersonalizedChecklist(
      'caste',
      'Himachal Pradesh',
      'Kangra',
      {
        category_type: 'sc',
        usage_scope: 'state',
        supporting_evidence: 'not_available',
        residence_proof: 'available',
      },
      {}
    ),
    completedRoadmapSteps: [],
    createdAt: '2026-12-01',
    updatedAt: '2026-12-02',
  },
];
