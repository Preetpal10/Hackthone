import {
  ChecklistItem,
  DistrictInfo,
  RegionInfo,
  RoadmapStep,
  SavedApplication,
  ServiceDefinition,
  ServiceId,
  WarningItem,
} from '../types';

export const INDIAN_REGIONS: RegionInfo[] = [
  {
    name: 'Andhra Pradesh',
    code: 'AP',
    type: 'State',
    portal: 'gramawardsachivalayam.ap.gov.in',
    rpo: 'RPO Vijayawada / Visakhapatnam',
    districtCount: 26,
    summaryNote: 'Ward/Village Sachivalayam & Meeseva portal guidance configured for Andhra Pradesh.',
  },
  {
    name: 'Arunachal Pradesh',
    code: 'AR',
    type: 'State',
    portal: 'eservice.arunachal.gov.in',
    rpo: 'RPO Guwahati',
    districtCount: 26,
    summaryNote: 'e-Service Arunachal & Deputy Commissioner office rules configured.',
  },
  {
    name: 'Assam',
    code: 'AS',
    type: 'State',
    portal: 'rtps.assam.gov.in',
    rpo: 'RPO Guwahati',
    districtCount: 35,
    summaryNote: 'Assam Right to Public Service (RTPS) & Sewa Setu guidance configured.',
  },
  {
    name: 'Bihar',
    code: 'BR',
    type: 'State',
    portal: 'serviceonline.bihar.gov.in',
    rpo: 'RPO Patna',
    districtCount: 38,
    summaryNote: 'RTPS Bihar (ServicePlus) & Circle Officer verification rules configured.',
  },
  {
    name: 'Chhattisgarh',
    code: 'CG',
    type: 'State',
    portal: 'edistrict.cgstate.gov.in',
    rpo: 'RPO Raipur',
    districtCount: 33,
    summaryNote: 'e-District Chhattisgarh & Lok Seva Kendra guidance configured.',
  },
  {
    name: 'Goa',
    code: 'GA',
    type: 'State',
    portal: 'goaonline.gov.in',
    rpo: 'RPO Panaji',
    districtCount: 2,
    summaryNote: 'Goa Online & Mamlatdar verification rules configured for North & South Goa.',
  },
  {
    name: 'Gujarat',
    code: 'GJ',
    type: 'State',
    portal: 'digitalgujarat.gov.in',
    rpo: 'RPO Ahmedabad / Surat / Rajkot',
    districtCount: 33,
    summaryNote: 'Digital Gujarat & Talati/Mamlatdar guidance configured.',
  },
  {
    name: 'Haryana',
    code: 'HR',
    type: 'State',
    portal: 'saralharyana.gov.in',
    rpo: 'RPO Chandigarh / Delhi',
    districtCount: 22,
    summaryNote: 'Antyodaya-SARAL & Parivar Pehchan Patra (PPP) rules configured for Haryana.',
  },
  {
    name: 'Himachal Pradesh',
    code: 'HP',
    type: 'Demo',
    portal: 'edistrict.hp.gov.in',
    rpo: 'RPO Shimla',
    districtCount: 12,
    summaryNote: '12 districts supported · Full e-District, Sarathi RTO, and RPO Shimla guidance ready.',
  },
  {
    name: 'Jharkhand',
    code: 'JH',
    type: 'State',
    portal: 'jharsewa.jharkhand.gov.in',
    rpo: 'RPO Ranchi',
    districtCount: 24,
    summaryNote: 'JharSewa & Pragya Kendra guidance configured for Jharkhand.',
  },
  {
    name: 'Karnataka',
    code: 'KA',
    type: 'State',
    portal: 'sevasindhu.karnataka.gov.in',
    rpo: 'RPO Bengaluru',
    districtCount: 31,
    summaryNote: 'Seva Sindhu & Nadakacheri revenue rules configured for Karnataka.',
  },
  {
    name: 'Kerala',
    code: 'KL',
    type: 'State',
    portal: 'edistrict.kerala.gov.in',
    rpo: 'RPO Thiruvananthapuram / Kochi',
    districtCount: 14,
    summaryNote: 'e-District Kerala & Akshaya Centre guidance configured.',
  },
  {
    name: 'Madhya Pradesh',
    code: 'MP',
    type: 'State',
    portal: 'mpedistrict.gov.in',
    rpo: 'RPO Bhopal',
    districtCount: 55,
    summaryNote: 'MP e-District & Lok Seva Kendra rules configured.',
  },
  {
    name: 'Maharashtra',
    code: 'MH',
    type: 'State',
    portal: 'aaplesarkar.mahaonline.gov.in',
    rpo: 'RPO Mumbai / Pune / Nagpur',
    districtCount: 36,
    summaryNote: 'Aaple Sarkar & MahaOnline Setu Kendra guidance configured.',
  },
  {
    name: 'Manipur',
    code: 'MN',
    type: 'State',
    portal: 'eservicesmanipur.gov.in',
    rpo: 'RPO Guwahati',
    districtCount: 16,
    summaryNote: 'e-Services Manipur & DC office verification rules configured.',
  },
  {
    name: 'Meghalaya',
    code: 'ML',
    type: 'State',
    portal: 'meghalaya.gov.in',
    rpo: 'RPO Guwahati',
    districtCount: 12,
    summaryNote: 'Meghalaya e-District & CSC guidance configured.',
  },
  {
    name: 'Mizoram',
    code: 'MZ',
    type: 'State',
    portal: 'edistrict.mizoram.gov.in',
    rpo: 'RPO Guwahati',
    districtCount: 11,
    summaryNote: 'e-District Mizoram & Local Council verification rules configured.',
  },
  {
    name: 'Nagaland',
    code: 'NL',
    type: 'State',
    portal: 'edistrict.nagaland.gov.in',
    rpo: 'RPO Guwahati',
    districtCount: 16,
    summaryNote: 'e-District Nagaland & DC/ADC verification guidance configured.',
  },
  {
    name: 'Odisha',
    code: 'OD',
    type: 'State',
    portal: 'edistrict.odisha.gov.in',
    rpo: 'RPO Bhubaneswar',
    districtCount: 30,
    summaryNote: 'Odisha e-District & Mo Seba Kendra verification rules configured.',
  },
  {
    name: 'Punjab',
    code: 'PB',
    type: 'State',
    portal: 'connect.punjab.gov.in',
    rpo: 'RPO Chandigarh / Jalandhar / Amritsar',
    districtCount: 23,
    summaryNote: 'Sewa Kendra & e-Sewa Punjab rules configured.',
  },
  {
    name: 'Rajasthan',
    code: 'RJ',
    type: 'State',
    portal: 'emitra.rajasthan.gov.in',
    rpo: 'RPO Jaipur',
    districtCount: 50,
    summaryNote: 'e-Mitra & Jan Aadhaar verification rules configured for Rajasthan.',
  },
  {
    name: 'Sikkim',
    code: 'SK',
    type: 'State',
    portal: 'sikkim.gov.in',
    rpo: 'RPO Kolkata',
    districtCount: 6,
    summaryNote: 'Sikkim e-District & DAC office rules configured.',
  },
  {
    name: 'Tamil Nadu',
    code: 'TN',
    type: 'State',
    portal: 'tnedistrict.tn.gov.in',
    rpo: 'RPO Chennai / Madurai / Coimbatore',
    districtCount: 38,
    summaryNote: 'TNeGA e-Sevai & VAO/RI verification guidance configured.',
  },
  {
    name: 'Telangana',
    code: 'TS',
    type: 'State',
    portal: 'ts.meeseva.telangana.gov.in',
    rpo: 'RPO Hyderabad',
    districtCount: 33,
    summaryNote: 'MeeSeva Telangana & MRO/Tahsildar guidance configured.',
  },
  {
    name: 'Tripura',
    code: 'TR',
    type: 'State',
    portal: 'edistrict.tripura.gov.in',
    rpo: 'RPO Kolkata',
    districtCount: 8,
    summaryNote: 'e-District Tripura & SDM verification rules configured.',
  },
  {
    name: 'Uttar Pradesh',
    code: 'UP',
    type: 'State',
    portal: 'edistrict.up.gov.in',
    rpo: 'RPO Lucknow / Ghaziabad / Bareilly',
    districtCount: 75,
    summaryNote: 'e-District UP & Jan Seva Kendra (Lekhpal verification) rules configured.',
  },
  {
    name: 'Uttarakhand',
    code: 'UK',
    type: 'State',
    portal: 'eservices.uk.gov.in',
    rpo: 'RPO Dehradun',
    districtCount: 13,
    summaryNote: 'Apuni Sarkar & Uttarakhand e-District guidance configured.',
  },
  {
    name: 'West Bengal',
    code: 'WB',
    type: 'State',
    portal: 'edistrict.wb.gov.in',
    rpo: 'RPO Kolkata',
    districtCount: 23,
    summaryNote: 'WB e-District & Bangla Sahayata Kendra (BSK) guidance configured.',
  },
  {
    name: 'Andaman & Nicobar Islands',
    code: 'AN',
    type: 'UT',
    portal: 'edistrict.andaman.gov.in',
    rpo: 'RPO Chennai',
    districtCount: 3,
    summaryNote: 'Andaman & Nicobar e-District & Tehsil rules configured.',
  },
  {
    name: 'Chandigarh',
    code: 'CH',
    type: 'UT',
    portal: 'chdservices.gov.in',
    rpo: 'RPO Chandigarh',
    districtCount: 1,
    summaryNote: 'Sampark Centre & UT Administration Chandigarh rules configured.',
  },
  {
    name: 'Dadra & Nagar Haveli & Daman & Diu',
    code: 'DN',
    type: 'UT',
    portal: 'dnh.gov.in',
    rpo: 'RPO Surat',
    districtCount: 3,
    summaryNote: 'UT e-District & Mamlatdar verification guidance configured.',
  },
  {
    name: 'Delhi (NCT)',
    code: 'DL',
    type: 'UT',
    portal: 'edistrict.delhigovt.nic.in',
    rpo: 'RPO Delhi',
    districtCount: 11,
    summaryNote: 'e-District Delhi & SDM Revenue Sub-Division guidance configured.',
  },
  {
    name: 'Jammu & Kashmir',
    code: 'JK',
    type: 'UT',
    portal: 'jansugam.jk.gov.in',
    rpo: 'RPO Jammu / Srinagar',
    districtCount: 20,
    summaryNote: 'JanSugam e-UNNAT & Tehsildar verification rules configured.',
  },
  {
    name: 'Ladakh',
    code: 'LA',
    type: 'UT',
    portal: 'edistrict.ladakh.gov.in',
    rpo: 'RPO Jammu',
    districtCount: 2,
    summaryNote: 'Ladakh e-District & Leh/Kargil Tehsil rules configured.',
  },
  {
    name: 'Lakshadweep',
    code: 'LD',
    type: 'UT',
    portal: 'edistrict.lakshadweep.gov.in',
    rpo: 'RPO Kochi',
    districtCount: 1,
    summaryNote: 'Lakshadweep e-District & Island SDO verification rules configured.',
  },
  {
    name: 'Puducherry',
    code: 'PY',
    type: 'UT',
    portal: 'edistrict.py.gov.in',
    rpo: 'RPO Chennai',
    districtCount: 4,
    summaryNote: 'Puducherry e-District & Taluk office verification guidance configured.',
  },
];

export const HIMACHAL_DISTRICTS: DistrictInfo[] = [
  {
    name: 'Bilaspur',
    code: 'BLS',
    rto: 'HP-24',
    tehsil: 'Tehsil Sadar Bilaspur',
    passportCenter: 'RPO Shimla',
    note: 'e-District & RTO Bilaspur · RPO Shimla',
  },
  {
    name: 'Chamba',
    code: 'CHM',
    rto: 'HP-48',
    tehsil: 'Tehsil Chamba',
    passportCenter: 'RPO Shimla',
    note: 'e-District & RTO Chamba · RPO Shimla',
  },
  {
    name: 'Hamirpur',
    code: 'HMR',
    rto: 'HP-22',
    tehsil: 'Tehsil Hamirpur',
    passportCenter: 'PSK Hamirpur',
    note: 'e-District & RTO Hamirpur · PSK Hamirpur',
  },
  {
    name: 'Kangra',
    code: 'KNG',
    rto: 'HP-39 / HP-40',
    tehsil: 'Tehsil Dharamshala',
    passportCenter: 'PSK Palampur',
    note: 'e-District & RTO Dharamshala · PSK Palampur',
  },
  {
    name: 'Kinnaur',
    code: 'KNR',
    rto: 'HP-25',
    tehsil: 'Tehsil Reckong Peo',
    passportCenter: 'RPO Shimla',
    note: 'Tribal Sub-Plan · e-District Kinnaur',
  },
  {
    name: 'Kullu',
    code: 'KLU',
    rto: 'HP-34',
    tehsil: 'Tehsil Kullu',
    passportCenter: 'RPO Shimla',
    note: 'e-District & RTO Kullu · RPO Shimla',
  },
  {
    name: 'Lahaul and Spiti',
    code: 'LSP',
    rto: 'HP-42',
    tehsil: 'Tehsil Keylong',
    passportCenter: 'RPO Shimla',
    note: 'Tribal Sub-Plan · Keylong / Kaza RLA',
  },
  {
    name: 'Mandi',
    code: 'MND',
    rto: 'HP-33',
    tehsil: 'Tehsil Sadar Mandi',
    passportCenter: 'POPSK Mandi',
    note: 'e-District & RTO Mandi · POPSK Mandi',
  },
  {
    name: 'Shimla',
    code: 'SHM',
    rto: 'HP-03 / HP-51',
    tehsil: 'SDM / Tehsil Shimla',
    passportCenter: 'RPO Shimla',
    note: 'State Capital · RPO Shimla HQ · e-District & RTO HP-03',
  },
  {
    name: 'Sirmaur',
    code: 'SMR',
    rto: 'HP-18',
    tehsil: 'Tehsil Nahan',
    passportCenter: 'RPO Shimla',
    note: 'e-District & RTO Nahan · RPO Shimla',
  },
  {
    name: 'Solan',
    code: 'SLN',
    rto: 'HP-14',
    tehsil: 'Tehsil Solan',
    passportCenter: 'POPSK Solan',
    note: 'e-District & RTO Solan · POPSK Solan',
  },
  {
    name: 'Una',
    code: 'UNA',
    rto: 'HP-20',
    tehsil: 'Tehsil Una',
    passportCenter: 'POPSK Una',
    note: 'e-District & RTO Una · POPSK Una',
  },
];

export function getDistrictsForRegion(stateName: string): DistrictInfo[] {
  if (stateName === 'Himachal Pradesh') {
    return HIMACHAL_DISTRICTS;
  }
  const region = INDIAN_REGIONS.find((r) => r.name === stateName) || INDIAN_REGIONS[8];
  const short = region.code;
  return [
    {
      name: `${stateName} Capital / HQ`,
      code: `${short}1`,
      rto: `${short}-01`,
      tehsil: `SDM / Tehsil Central (${stateName})`,
      passportCenter: region.rpo,
      note: `${region.portal} · ${region.rpo}`,
    },
    {
      name: `${stateName} Urban Circle`,
      code: `${short}2`,
      rto: `${short}-02`,
      tehsil: `Municipal / Revenue Circle`,
      passportCenter: region.rpo,
      note: `Urban Local Body · ${region.portal}`,
    },
    {
      name: `${stateName} Rural / Tehsil`,
      code: `${short}3`,
      rto: `${short}-03`,
      tehsil: `Block / Taluka Revenue Office`,
      passportCenter: region.rpo,
      note: `Gram Panchayat & Tehsil Path · ${region.portal}`,
    },
  ];
}

export const SERVICES: Record<ServiceId, ServiceDefinition> = {
  income: {
    id: 'income',
    code: 'INC',
    name: 'Income Certificate',
    shortName: 'Income Certificate',
    category: 'state',
    categoryBadge: 'State & District',
    badgeVariant: 'primary',
    footerBadge: '7–15 days',
    footerBadgeVariant: 'success',
    shortSummary: 'Residence proof and family income affidavit guidance for scholarships, EWS, and welfare schemes.',
    exploreDesc: 'Certifies annual family income from all known sources. Required for scholarships, EWS reservation, and state welfare benefits.',
    issuingOfficeLabel: 'Issuing Office',
    issuingOffice: 'Tehsildar / e-District',
    feeLabel: 'Typical Fee',
    typicalFee: '₹15 – ₹50',
    timeline: '7–15 working days',
    detailBadge: 'State & District Service',
    detailTitlePrefix: 'Income Certificate',
    detailDesc:
      'Official certification of annual family income from all known sources, issued by the Tehsildar or Naib Tehsildar through e-District or your nearest citizen service centre.',
    requirements: [
      'Valid state residence proof (Bonafide certificate, Ration Card, or Electricity/Water bill).',
      'Self-declaration or notarized affidavit clearly stating annual family income from all known sources.',
      'Patwari / Ward Councillor income verification report (mandatory for rural and urban Tehsil scrutiny).',
    ],
    questions: [
      {
        id: 'applicant_status',
        title: 'Who is applying for the Income Certificate?',
        helpText: 'Determines whether family head records or student dependent proofs are required.',
        options: [
          { id: 'student', label: 'Student / Dependent (with Parent Income)' },
          { id: 'head', label: 'Head of Family / Self-Earning Adult' },
          { id: 'senior', label: 'Senior Citizen / Pensioner' },
        ],
      },
      {
        id: 'purpose',
        title: 'What is the primary purpose of your Income Certificate?',
        helpText: 'Your purpose determines the income ceiling, affidavit format, and whether central or state rules apply.',
        options: [
          {
            id: 'scholarship',
            label: 'College Scholarship / Fee Waiver',
            conditional: {
              id: 'scholarship_holder',
              title: 'Conditional Follow-up: Student Bonafide Check',
              description: "Since you selected Scholarship, is the certificate being issued in the student's name or parent's name?",
              options: [
                { id: 'parent', label: 'Parent / Guardian Name (Recommended)' },
                { id: 'student', label: 'Student Name' },
              ],
            },
          },
          {
            id: 'ews',
            label: 'EWS Reservation (Central / State)',
            conditional: {
              id: 'ews_assets',
              title: 'Conditional Follow-up: Asset & Land Ceiling',
              description: 'EWS requires total family income under ₹8 lakh AND verification of residential/agricultural land limits.',
              options: [
                { id: 'under_limit', label: 'Family meets ₹8L & land limit' },
                { id: 'unsure', label: 'Need Patwari land check first' },
              ],
            },
          },
          { id: 'welfare', label: 'State Welfare / Pension / Legal Aid' },
        ],
      },
      {
        id: 'residence_type',
        title: 'What type of residential area do you live in?',
        helpText: 'Urban wards require Municipal Councillor countersignature, while rural areas use Patwari & Panchayat reports.',
        options: [
          { id: 'urban', label: 'Urban Ward / Municipal Corporation' },
          { id: 'rural', label: 'Rural Gram Panchayat / Village' },
        ],
      },
      {
        id: 'income_source',
        title: 'What are your household sources of income?',
        helpText: 'Every active income category must be declared on the affidavit to prevent Tehsil return.',
        options: [
          { id: 'salaried_agri', label: 'Salaried & Agriculture' },
          { id: 'salaried', label: 'Salaried / Government / Private Job' },
          { id: 'self_employed', label: 'Business / Self-Employed / Farming' },
        ],
      },
    ],
  },
  caste: {
    id: 'caste',
    code: 'CST',
    name: 'Caste Certificate',
    shortName: 'Caste Certificate (SC/ST & OBC)',
    category: 'state',
    categoryBadge: 'State & District',
    badgeVariant: 'primary',
    footerBadge: '10–21 days',
    footerBadgeVariant: 'success',
    shortSummary: 'Separate SC/ST and OBC (Non-Creamy Layer) document paths, patwari reports, and state portal rules.',
    exploreDesc: 'Dedicated guidance for SC/ST and OBC (Creamy vs Non-Creamy Layer) applications with patwari & revenue verification steps.',
    issuingOfficeLabel: 'Issuing Office',
    issuingOffice: 'SDM / Tehsil',
    feeLabel: 'Typical Fee',
    typicalFee: '₹15 – ₹50',
    timeline: '10–21 working days',
    detailBadge: 'State & District · SC/ST & OBC',
    detailTitlePrefix: 'Caste Certificate — SC/ST & OBC Guidance',
    detailDesc:
      'Separate application workflows for Scheduled Caste (SC), Scheduled Tribe (ST), and Other Backward Classes (OBC Non-Creamy Layer) with revenue & lineage verification.',
    requirements: [
      'SC/ST: Lineage proof via Jamabandi / Parivar Register and paternal caste verification.',
      'OBC (NCL): Valid Income Certificate + Non-Creamy Layer declaration confirming annual family income below ₹8 lakh.',
      'Patwari and Gram Panchayat Pradhan / Municipal verification before SDM/Tehsildar approval.',
    ],
    questions: [
      {
        id: 'category_type',
        title: 'Which caste category certificate are you applying for?',
        helpText: 'SC/ST certificates require paternal lineage proof, whereas OBC Non-Creamy Layer requires annual income verification.',
        options: [
          {
            id: 'obc_ncl',
            label: 'OBC (Non-Creamy Layer)',
            conditional: {
              id: 'obc_income',
              title: 'Conditional Follow-up: Non-Creamy Layer Ceiling',
              description: 'Do you already hold a valid Income Certificate from the current financial year (below ₹8 lakh)?',
              options: [
                { id: 'has_income', label: 'Yes, valid Income Certificate ready' },
                { id: 'needs_income', label: 'No, need to attach income proof' },
              ],
            },
          },
          { id: 'sc', label: 'Scheduled Caste (SC)' },
          { id: 'st', label: 'Scheduled Tribe (ST)' },
        ],
      },
      {
        id: 'usage_scope',
        title: 'Where will this Caste Certificate be submitted?',
        helpText: 'Central government jobs/admissions require the prescribed Central format instead of state-only format.',
        options: [
          { id: 'central', label: 'Central Govt Jobs / NEET / JEE / UPSC' },
          { id: 'state', label: 'State Govt Schemes & Admissions' },
        ],
      },
      {
        id: 'lineage_proof',
        title: 'Which paternal lineage record is available in your family?',
        helpText: 'Revenue clerks verify caste continuity through father or paternal grandfather records.',
        options: [
          { id: 'father_cert', label: "Father's / Sibling's existing Caste Certificate" },
          { id: 'jamabandi', label: 'Jamabandi / Shajra Nasab / Parivar Register' },
        ],
      },
      {
        id: 'residence_area',
        title: 'Where is your permanent revenue record maintained?',
        helpText: 'Determines whether your local verification happens at the Panchayat or Municipal Ward level.',
        options: [
          { id: 'rural', label: 'Rural Revenue Village (Patwari Halqa)' },
          { id: 'urban', label: 'Urban Municipal Ward' },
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
    footerBadge: '48 hrs e-PAN',
    footerBadgeVariant: 'success',
    shortSummary: 'Form 49A requirements via Protean (NSDL) or UTIITSL, e-KYC vs physical submission, and Aadhaar linking.',
    exploreDesc: 'New Form 49A or correction workflow through Protean (NSDL) and UTIITSL, including instant Aadhaar e-KYC and physical card rules.',
    issuingOfficeLabel: 'Portal',
    issuingOffice: 'Protean / UTIITSL',
    feeLabel: 'Govt Fee',
    typicalFee: '₹107 (India)',
    timeline: '48 hrs e-PAN · 10–15 days card',
    detailBadge: 'Central Government Service',
    detailTitlePrefix: 'PAN Card — Protean (NSDL) & UTIITSL',
    detailDesc:
      'All-India Permanent Account Number (Form 49A) application or correction workflow, supporting instant Aadhaar e-KYC and physical card dispatch.',
    requirements: [
      'Aadhaar Card with active mobile number for instant OTP-based e-KYC (paperless).',
      'Proof of Date of Birth and Address matching Aadhaar spelling character-for-character.',
      'Two passport-size photographs and signature scan if choosing physical Form 49A mode.',
    ],
    questions: [
      {
        id: 'pan_type',
        title: 'What type of PAN request are you making?',
        helpText: 'New applicants use Form 49A, while existing PAN holders use the Changes/Correction form.',
        options: [
          { id: 'new_pan', label: 'New PAN Card (Indian Citizen · Form 49A)' },
          {
            id: 'correction',
            label: 'Name / DOB / Signature Correction or Reprint',
            conditional: {
              id: 'correction_proof',
              title: 'Conditional Follow-up: Supporting Proof for Changes',
              description: 'Name or DOB updates require documentary proof matching the corrected spelling.',
              options: [
                { id: 'aadhaar_match', label: 'Aadhaar already has updated details' },
                { id: 'gazette_10th', label: 'Using 10th Certificate / Gazette' },
              ],
            },
          },
        ],
      },
      {
        id: 'aadhaar_otp',
        title: 'Is your mobile number linked with Aadhaar for OTP?',
        helpText: 'Active Aadhaar OTP allows paperless e-KYC in 48 hours without mailing physical documents.',
        options: [
          { id: 'yes_otp', label: 'Yes, Aadhaar OTP works on my phone (Paperless e-KYC)' },
          { id: 'no_otp', label: 'No, need scan upload / physical e-Sign mode' },
        ],
      },
      {
        id: 'card_format',
        title: 'Do you need a physical PVC PAN card delivered by post?',
        helpText: 'e-PAN only costs ₹72, while physical PAN + e-PAN within India costs ₹107.',
        options: [
          { id: 'both', label: 'Both Physical Card + e-PAN (₹107)' },
          { id: 'epan_only', label: 'Digital e-PAN PDF only (₹72)' },
        ],
      },
      {
        id: 'applicant_age',
        title: 'Is the applicant 18 years or older?',
        helpText: 'Minor PAN applications require parent/representative assessee KYC and carry no photo on card.',
        options: [
          { id: 'adult', label: 'Adult (18+ years)' },
          { id: 'minor', label: 'Minor (Under 18 · Parent KYC required)' },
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
    categoryBadge: 'Parivahan / RTO',
    badgeVariant: 'primary',
    footerBadge: 'LL + 30 days wait',
    footerBadgeVariant: 'warning',
    shortSummary: 'Sarathi Parivahan Learner Licence, 30-day waiting window, Form 1A medical rules, and RTO driving test.',
    exploreDesc: 'End-to-end Sarathi Parivahan path: Learner Licence (LL), mandatory 30-day practice window, and permanent RTO driving test.',
    issuingOfficeLabel: 'Authority',
    issuingOffice: 'District RTO / RLA',
    feeLabel: 'Typical Fee',
    typicalFee: '₹200 – ₹700',
    timeline: 'LL instant · DL after 30 days',
    detailBadge: 'Sarathi Parivahan · District RTO',
    detailTitlePrefix: 'Driving Licence — Learner & Permanent',
    detailDesc:
      'Guided path through Sarathi Parivahan for Learner Licence (LL), mandatory 30-day practice window, and RTO/RLA driving skill test.',
    requirements: [
      'Learner Licence (LL) via online Sarathi Aadhaar authentication and road-sign test.',
      'Form 1 self-declaration of physical fitness (Form 1A medical certificate if age 40+).',
      'In-person driving skill test at District RTO/RLA track between 30 and 180 days of LL issue.',
    ],
    questions: [
      {
        id: 'dl_stage',
        title: 'Which stage of the Driving Licence process are you at?',
        helpText: 'Every new driver must hold a valid Learner Licence for at least 30 days before booking a permanent DL test.',
        options: [
          { id: 'fresh_ll', label: 'First-time applicant (Need Learner Licence first)' },
          {
            id: 'll_to_dl',
            label: 'Already hold Learner Licence (30+ days old)',
            conditional: {
              id: 'll_validity',
              title: 'Conditional Follow-up: LL Window Check',
              description: 'Permanent DL slot must be booked between Day 31 and Day 180 of Learner Licence issue.',
              options: [
                { id: 'within_window', label: 'Within 30–180 days window' },
                { id: 'expired', label: 'LL expired (Must reissue LL first)' },
              ],
            },
          },
          { id: 'renewal', label: 'Driving Licence Renewal / Address Update' },
        ],
      },
      {
        id: 'vehicle_class',
        title: 'Which vehicle class are you applying for?',
        helpText: 'Applying for Two-Wheeler + Four-Wheeler together saves an extra RTO appointment.',
        options: [
          { id: 'mcwg_lmv', label: 'Motorcycle with Gear + Car (MCWG + LMV)' },
          { id: 'lmv', label: 'Car / Light Motor Vehicle (LMV) only' },
          { id: 'mcwg', label: 'Two-Wheeler (MCWG / MCWOG) only' },
        ],
      },
      {
        id: 'age_bracket',
        title: 'What is the applicant age bracket?',
        helpText: 'Applicants aged 40 years or above must upload Form 1A signed by a registered medical practitioner.',
        options: [
          { id: 'under_40', label: '18 to 39 years (Form 1 self-declaration)' },
          { id: 'over_40', label: '40 years or older (Form 1A Medical Certificate required)' },
        ],
      },
      {
        id: 'ekyc_mode',
        title: 'How will you verify identity on Sarathi Parivahan?',
        helpText: 'Contactless Aadhaar e-KYC lets you take the Learner Licence test from home.',
        options: [
          { id: 'aadhaar_home', label: 'Aadhaar e-KYC (Take LL test online from home)' },
          { id: 'rto_visit', label: 'Physical Document Verification at District RTO/RLA' },
        ],
      },
    ],
  },
  passport: {
    id: 'passport',
    code: 'PSP',
    name: 'Passport',
    shortName: 'Passport (RPO Shimla)',
    category: 'central',
    categoryBadge: 'Central / RPO',
    badgeVariant: 'success',
    footerBadge: '15–30 days',
    footerBadgeVariant: 'success',
    shortSummary: 'Passport Seva Kendra booking, Normal vs Tatkaal rules, police verification, and regional RPO guidance.',
    exploreDesc: 'Fresh or renewal guidance via Passport Seva Kendra, ECR vs Non-ECR check, police verification, and RPO jurisdiction.',
    issuingOfficeLabel: 'Office',
    issuingOffice: 'PSK / Regional RPO',
    feeLabel: 'Normal Fee',
    typicalFee: '₹1,500',
    timeline: '15–30 days (Normal)',
    detailBadge: 'Passport Seva · MEA',
    detailTitlePrefix: 'Passport — Passport Seva & RPO',
    detailDesc:
      'Fresh or reissue passport guidance covering Passport Seva Kendra (PSK), Post Office PSK (POPSK), Non-ECR eligibility, and local Police Verification.',
    requirements: [
      'Proof of Present Address (Aadhaar, Electricity Bill, or Bank Passbook with photo).',
      'Proof of Date of Birth & Non-ECR eligibility (Class 10th Marksheet/Certificate).',
      'In-person biometric appointment at PSK/POPSK followed by local Police verification.',
    ],
    questions: [
      {
        id: 'passport_type',
        title: 'Are you applying for a Fresh Passport or a Re-issue?',
        helpText: 'Re-issue applies for expired passports, exhausted pages, or address/name updates.',
        options: [
          { id: 'fresh', label: 'Fresh Passport (First-time applicant)' },
          { id: 'reissue', label: 'Re-issue / Renewal of Existing Passport' },
        ],
      },
      {
        id: 'scheme_speed',
        title: 'Which processing speed do you need?',
        helpText: 'Tatkaal costs ₹2,000 extra (total ₹3,500) and requires 3 specific identity proofs.',
        options: [
          { id: 'normal', label: 'Normal Scheme (₹1,500 · 15–30 days)' },
          {
            id: 'tatkaal',
            label: 'Tatkaal Scheme (₹3,500 · 1–3 working days)',
            conditional: {
              id: 'tatkaal_docs',
              title: 'Conditional Follow-up: Tatkaal 3-Document Rule',
              description: 'Tatkaal requires any 3 valid documents from the MEA list (e.g., Aadhaar + PAN + Voter ID / Bank Passbook).',
              options: [
                { id: 'three_ready', label: 'Yes, 3 documents with matching name ready' },
                { id: 'switch_normal', label: 'Prefer Normal scheme if docs differ' },
              ],
            },
          },
        ],
      },
      {
        id: 'education_ecr',
        title: 'Do you have a Class 10th (Matriculation) pass certificate?',
        helpText: 'Determines whether your passport qualifies for Non-ECR (ECNR) status automatically.',
        options: [
          { id: 'matric_pass', label: 'Yes, Class 10th or higher passed (Non-ECR)' },
          { id: 'below_10th', label: 'No, below Class 10th (ECR category)' },
        ],
      },
      {
        id: 'address_stay',
        title: 'Have you lived at your current address for over 1 year?',
        helpText: 'Staying under 1 year at your current address requires declaring all previous addresses for police verification.',
        options: [
          { id: 'over_1yr', label: 'Yes, 1+ year at current address' },
          { id: 'under_1yr', label: 'No, moved within the past 12 months' },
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
  const distCode = dist?.code ?? districtName.slice(0, 3).toUpperCase();
  const svcCode = SERVICES[serviceId].code;
  return `${stateCode}-${distCode}-${svcCode}-2026`;
}

export function buildPersonalizedChecklist(
  serviceId: ServiceId,
  stateName: string,
  districtName: string,
  answers: Record<string, string>,
  conditionalAnswers: Record<string, string>
): ChecklistItem[] {
  const isHP = stateName === 'Himachal Pradesh';
  if (serviceId === 'income') {
    const isScholarship = answers.purpose === 'scholarship' || !answers.purpose;
    const isEws = answers.purpose === 'ews';
    const isRural = answers.residence_type === 'rural';
    return [
      {
        id: 'inc-1',
        title: `Residence Proof (${stateName})`,
        detail: isHP
          ? `Bonafide Himachali certificate, Ration Card, or Electricity bill matching ${districtName} address.`
          : `Domicile certificate, Ration Card, or latest Utility Bill matching ${districtName} address.`,
        done: true,
      },
      {
        id: 'inc-2',
        title: isScholarship ? 'Aadhaar Card (Parent & Student)' : 'Applicant Aadhaar Card',
        detail: isScholarship
          ? 'Clear front/back scan; name spelling must match school/college records.'
          : 'Clear front/back scan with active address and consistent spelling.',
        done: true,
      },
      {
        id: 'inc-3',
        title: 'Passport-Size Photograph',
        detail: isHP
          ? 'Recent color photograph on white background (2 copies for physical LMK filing).'
          : 'Recent color photograph on white background for portal upload.',
        done: true,
      },
      {
        id: 'inc-4',
        title: 'Affidavit Showing Family Income from Known Sources',
        detail: isEws
          ? 'Notarized ₹10 stamp paper declaration confirming family income under ₹8 lakh and land/flat asset limits.'
          : 'Notarized ₹10 stamp paper declaration detailing salary, agriculture, or business income.',
        done: false,
      },
      {
        id: 'inc-5',
        title: isRural
          ? 'Patwari & Gram Panchayat Pradhan Verification Report'
          : 'Patwari / Ward Councillor Verification Report',
        detail: 'Signed local income verification obtained before final Tehsildar approval.',
        done: false,
      },
    ];
  }

  if (serviceId === 'caste') {
    const isObc = answers.category_type === 'obc_ncl' || !answers.category_type;
    return [
      {
        id: 'cst-1',
        title: 'Applicant Identity & Residence Proof',
        detail: `Aadhaar Card and Ration Card / ${isHP ? 'Bonafide Himachali' : 'Domicile'} proof for ${districtName}.`,
        done: true,
      },
      {
        id: 'cst-2',
        title: 'Paternal Lineage / Caste Continuity Proof',
        detail:
          answers.lineage_proof === 'father_cert'
            ? "Copy of Father's or Sibling's valid Caste Certificate issued in the state."
            : 'Jamabandi / Shajra Nasab / Parivar Register extract confirming paternal caste.',
        done: true,
      },
      {
        id: 'cst-3',
        title: isObc ? 'Current-Year Family Income Certificate (< ₹8 Lakh)' : 'Self-Declaration Affidavit of Caste',
        detail: isObc
          ? 'Mandatory for OBC Non-Creamy Layer status; must cover salary + agricultural + other income.'
          : 'Signed affidavit affirming SC/ST status and permanent domicile.',
        done: false,
      },
      {
        id: 'cst-4',
        title: 'Patwari & Panchayat / Municipal Verification Slip',
        detail: `Local field verification signed by Patwari / Ward authority in ${districtName}.`,
        done: false,
      },
    ];
  }

  if (serviceId === 'pan') {
    const isPaperless = answers.aadhaar_otp !== 'no_otp';
    return [
      {
        id: 'pan-1',
        title: 'Aadhaar Card (with Active Mobile Number)',
        detail: isPaperless
          ? 'Used for instant OTP-based Aadhaar e-KYC on Protean / UTIITSL.'
          : 'Required for identity, address, and date of birth verification.',
        done: true,
      },
      {
        id: 'pan-2',
        title: 'Date of Birth Proof (Class 10th / Birth Certificate)',
        detail: 'Must match Aadhaar name and birth date character-for-character.',
        done: true,
      },
      {
        id: 'pan-3',
        title: isPaperless ? 'Active UPI / Netbanking for ₹107 Fee' : '2 Passport Photos & Black-Ink Signature Scan',
        detail: isPaperless
          ? 'Digital payment receipt generates 15-digit Acknowledgment Number immediately.'
          : '200 DPI color scan (photo) and black ink on white paper (signature) for scan-based upload.',
        done: false,
      },
      ...(answers.pan_type === 'correction'
        ? [
            {
              id: 'pan-4',
              title: 'Existing PAN Card Copy & Supporting Change Proof',
              detail:
                conditionalAnswers.correction_proof === 'gazette_10th'
                  ? 'Self-attested existing PAN copy + Class 10th Certificate or Gazette notification.'
                  : 'Self-attested existing PAN copy + Aadhaar showing updated details.',
              done: false,
            },
          ]
        : []),
    ];
  }

  if (serviceId === 'dl') {
    const isOver40 = answers.age_bracket === 'over_40';
    return [
      {
        id: 'dl-1',
        title: 'Aadhaar Card (Age & Address Proof)',
        detail: `Required for Sarathi Parivahan contactless e-KYC in ${stateName}.`,
        done: true,
      },
      {
        id: 'dl-2',
        title: isOver40 ? 'Form 1A Medical Fitness Certificate' : 'Form 1 Self-Declaration of Physical Fitness',
        detail: isOver40
          ? 'Must be stamped and signed by a registered MBBS medical practitioner with photo.'
          : 'Submitted digitally inside the Sarathi Parivahan application portal.',
        done: true,
      },
      {
        id: 'dl-3',
        title: 'Passport Photo & Digital Signature Scan',
        detail: 'JPEG under 20 KB for Sarathi upload (automatically pulled if using Aadhaar e-KYC).',
        done: false,
      },
      {
        id: 'dl-4',
        title:
          answers.dl_stage === 'll_to_dl'
            ? 'Valid Learner Licence & Vehicle RC/Insurance for Track Test'
            : 'Learner Licence Fee Receipt & Road-Sign Test Completion',
        detail:
          answers.dl_stage === 'll_to_dl'
            ? 'Carry original Learner Licence (30+ days old) and road-worthy vehicle with "L" sticker to RTO.'
            : 'Complete online LL road-safety tutorial and pass 15-question sign test.',
        done: false,
      },
    ];
  }

  // Passport
  const isTatkaal = answers.scheme_speed === 'tatkaal';
  const isMatric = answers.education_ecr !== 'below_10th';
  return [
    {
      id: 'psp-1',
      title: 'Present Address Proof (Aadhaar / Electricity Bill / Bank Passbook)',
      detail: `Must reflect current ${districtName}, ${stateName} address for Police Verification.`,
      done: true,
    },
    {
      id: 'psp-2',
      title: isMatric ? 'Class 10th Certificate (DOB + Non-ECR Proof)' : 'Birth Certificate / Municipal DOB Record',
      detail: isMatric
        ? 'Serves simultaneously as Date of Birth proof and Non-ECR eligibility.'
        : 'Required for Date of Birth; applicant falls under ECR category without Class 10th pass.',
      done: true,
    },
    {
      id: 'psp-3',
      title: isTatkaal ? '3 Mandatory Tatkaal Identity Documents' : 'PSK Appointment Application Receipt (ARN)',
      detail: isTatkaal
        ? 'Carry Aadhaar + PAN + Voter ID / Photo Bank Passbook with identical name spelling.'
        : 'Print or download ARN confirmation for PSK / POPSK biometric entry.',
      done: false,
    },
    ...(answers.address_stay === 'under_1yr'
      ? [
          {
            id: 'psp-4',
            title: 'Previous 12-Month Residence Address Details',
            detail: 'List full pin codes and stay dates for prior residences to avoid Police Verification hold.',
            done: false,
          },
        ]
      : []),
  ];
}

export function buildWarnings(
  serviceId: ServiceId,
  stateName: string,
  districtName: string,
  answers: Record<string, string>
): WarningItem[] {
  const isHP = stateName === 'Himachal Pradesh';
  if (serviceId === 'income') {
    return [
      {
        id: 'w-inc-1',
        severity: 'high',
        badgeText: 'High rejection risk',
        title: 'Incomplete Income Affidavit Wording',
        description: isHP
          ? `Tehsildar offices in ${districtName} and across Himachal Pradesh routinely return applications if the affidavit omits agricultural or rental income, or only lists salary.`
          : `Revenue offices in ${districtName} routinely return applications if the affidavit omits agricultural or secondary family income.`,
        howToAvoid:
          'Explicitly state total annual family income from all known sources (salary, pension, agriculture, business) even if zero for a category.',
      },
      {
        id: 'w-inc-2',
        severity: 'caution',
        badgeText: 'Caution',
        title: 'Name Spelling Mismatch Across Aadhaar & School Records',
        description:
          "Scholarship portals reject Income Certificates if the parent's or student's initials differ from the Aadhaar e-KYC record.",
        howToAvoid: `Verify exact spelling on the ${isHP ? 'Lok Mitra Kendra' : 'citizen portal'} preview screen before final e-District submission.`,
      },
      {
        id: 'w-inc-3',
        severity: 'tip',
        badgeText: 'Pro tip',
        title: 'Keep Your Patwari Report Slip Safe',
        description:
          'Once your Ward Councillor or Patwari signs the verification slip, upload a clear 200 DPI scan so the Tehsil clerk can approve it without calling you back.',
      },
    ];
  }

  if (serviceId === 'caste') {
    return [
      {
        id: 'w-cst-1',
        severity: 'high',
        badgeText: 'High rejection risk',
        title: 'State Format Uploaded for Central Jobs/Admissions',
        description:
          'Central universities and UPSC/SSC reject state-language caste certificates that do not cite Central OBC/SC/ST lists.',
        howToAvoid: 'Select the Central Government format option at the e-District counter if applying for Central schemes.',
      },
      {
        id: 'w-cst-2',
        severity: 'caution',
        badgeText: 'Caution',
        title: 'Missing OBC Non-Creamy Layer Income Link',
        description:
          'OBC (NCL) certificates are held at SDM review if the attached Income Certificate is older than the current financial year.',
        howToAvoid: 'Attach a valid current-year family income proof under ₹8 lakh along with agricultural land details.',
      },
      {
        id: 'w-cst-3',
        severity: 'tip',
        badgeText: 'Pro tip',
        title: 'Attach Paternal Grandfather Jamabandi / Parivar Extract',
        description:
          'Including your paternal ancestor revenue entry speeds up Patwari verification by 4–6 working days.',
      },
    ];
  }

  if (serviceId === 'pan') {
    return [
      {
        id: 'w-pan-1',
        severity: 'high',
        badgeText: 'High rejection risk',
        title: 'Aadhaar & Form 49A Name / DOB Mismatch',
        description:
          'Even a single space or initial difference (e.g., "R. K. Sharma" vs "Rajesh Kumar Sharma") causes instant Protean/UTIITSL e-KYC failure.',
        howToAvoid: 'Enter your name and date of birth on Form 49A strictly as printed on your Aadhaar Card.',
      },
      {
        id: 'w-pan-2',
        severity: 'caution',
        badgeText: 'Caution',
        title: 'Applying for a Duplicate PAN Instead of Correction',
        description:
          'Holding two PAN numbers is illegal under Section 272B of the Income Tax Act and invites a ₹10,000 penalty.',
        howToAvoid: 'If you lost your card or forgot your number, always choose PAN Reprint/Correction rather than a fresh Form 49A.',
      },
      {
        id: 'w-pan-3',
        severity: 'tip',
        badgeText: 'Pro tip',
        title: 'Use Aadhaar Paperless e-KYC for 48-Hour e-PAN',
        description:
          'If your Aadhaar mobile number is active, e-KYC skips physical courier mailing and delivers your digitally signed e-PAN via email.',
      },
    ];
  }

  if (serviceId === 'dl') {
    return [
      {
        id: 'w-dl-1',
        severity: 'high',
        badgeText: 'High rejection risk',
        title: 'Missing Form 1A Medical Certificate (Age 40+)',
        description:
          answers.age_bracket === 'over_40'
            ? 'Because you are 40+, your Sarathi application will be put on hold without a doctor-signed Form 1A upload.'
            : 'Applicants aged 40 or above face immediate RTO hold if Form 1A is omitted.',
        howToAvoid: 'Download Form 1A from Sarathi, get it signed by an MBBS doctor, and upload a crisp scan before fee payment.',
      },
      {
        id: 'w-dl-2',
        severity: 'caution',
        badgeText: 'Caution',
        title: 'Booking Permanent DL Before 30 Days or After 180 Days',
        description:
          'Sarathi blocks DL test slot booking until 30 days after Learner Licence issue, and LL expires completely at 180 days.',
        howToAvoid: 'Set a calendar reminder for Day 31 after your LL approval to book your District RTO driving track slot.',
      },
      {
        id: 'w-dl-3',
        severity: 'tip',
        badgeText: 'Pro tip',
        title: 'Practice Track Tests & Bring Original RC/Insurance',
        description: `At ${districtName} RTO/RLA, inspectors check valid vehicle insurance, PUC, and L-plate before permitting the driving test.`,
      },
    ];
  }

  // Passport
  return [
    {
      id: 'w-psp-1',
      severity: 'high',
      badgeText: 'High rejection risk',
      title: 'Incomplete Previous Address History (< 1 Year Stay)',
      description:
        'Omitting a temporary hostel or rented address from the past 12 months triggers an "Adverse" Police Verification report.',
      howToAvoid: 'Declare every residential address from the past 1 year with accurate pin codes and month ranges.',
    },
    {
      id: 'w-psp-2',
      severity: 'caution',
      badgeText: 'Caution',
      title: 'Missing Class 10th Marksheet Causes ECR Stamp',
      description:
        'Without Class 10th proof at the PSK counter, your passport defaults to ECR (Emigration Check Required) even if you hold a college degree.',
      howToAvoid: 'Carry your original Matriculation certificate (or degree certificate) to the PSK/POPSK biometric counter.',
    },
    {
      id: 'w-psp-3',
      severity: 'tip',
      badgeText: 'Pro tip',
      title: 'Verify Your PSK / POPSK Slot Timing Early',
      description:
        'Arrive 15 minutes before your ARN batch time with original documents in a clear folder plus one self-attested photocopy set.',
    },
  ];
}

export function buildRoadmapSteps(
  serviceId: ServiceId,
  stateName: string,
  districtName: string
): RoadmapStep[] {
  const districts = getDistrictsForRegion(stateName);
  const dist = districts.find((d) => d.name === districtName) || districts[0];
  const region = INDIAN_REGIONS.find((r) => r.name === stateName) || INDIAN_REGIONS[8];
  const isHP = stateName === 'Himachal Pradesh';

  if (serviceId === 'income') {
    return [
      {
        stepNumber: 1,
        title: 'Prepare Affidavit & Residence Proof',
        dayBadge: 'Day 1',
        badgeStyle: 'success',
        circleStyle: 'success-tint',
        description: `Get your family income affidavit notarized at ${districtName} District Court or ${dist.tehsil} complex.`,
      },
      {
        stepNumber: 2,
        title: 'Patwari / Ward Councillor Verification',
        dayBadge: 'Day 2–4',
        badgeStyle: 'primary',
        circleStyle: 'primary',
        description: 'Obtain local verification signature confirming household income from all known sources.',
      },
      {
        stepNumber: 3,
        title: isHP ? 'Submit via e-District HP or Lok Mitra Kendra' : `Submit via ${region.portal}`,
        dayBadge: 'Day 5',
        badgeStyle: 'neutral',
        circleStyle: 'navy',
        description: isHP
          ? `Upload scanned PDFs at ${region.portal} or your nearest Lok Mitra Kendra (₹30 fee) and save the acknowledgment ID.`
          : `Upload scanned PDFs at ${region.portal} or nearest CSC centre and save your acknowledgment ID.`,
      },
      {
        stepNumber: 4,
        title: 'Tehsildar Digital Signature & Download',
        dayBadge: 'Day 7–15',
        badgeStyle: 'success',
        circleStyle: 'navy',
        description: `Receive SMS alert once digitally signed by ${dist.tehsil}; download QR-verified certificate online.`,
      },
    ];
  }

  if (serviceId === 'caste') {
    return [
      {
        stepNumber: 1,
        title: 'Gather Lineage & Income Records',
        dayBadge: 'Day 1–2',
        badgeStyle: 'success',
        circleStyle: 'success-tint',
        description: 'Collect Jamabandi / Parivar Register and father/sibling caste proof (plus Income Certificate for OBC NCL).',
      },
      {
        stepNumber: 2,
        title: 'Patwari & Panchayat / Ward Report',
        dayBadge: 'Day 3–6',
        badgeStyle: 'primary',
        circleStyle: 'primary',
        description: `Obtain field report from your Patwari and Gram Panchayat / Ward authority in ${districtName}.`,
      },
      {
        stepNumber: 3,
        title: isHP ? 'Apply at e-District HP / Lok Mitra Kendra' : `Apply via ${region.portal}`,
        dayBadge: 'Day 7',
        badgeStyle: 'neutral',
        circleStyle: 'navy',
        description: `Submit online form on ${region.portal} specifying State or Central format and save receipt.`,
      },
      {
        stepNumber: 4,
        title: 'SDM / Tehsildar Approval & Download',
        dayBadge: 'Day 10–21',
        badgeStyle: 'success',
        circleStyle: 'navy',
        description: `Once digitally signed by ${dist.tehsil}, download your QR-verified Caste Certificate.`,
      },
    ];
  }

  if (serviceId === 'pan') {
    return [
      {
        stepNumber: 1,
        title: 'Verify Aadhaar Spelling & Mobile OTP',
        dayBadge: 'Day 1 (10 min)',
        badgeStyle: 'success',
        circleStyle: 'success-tint',
        description: 'Confirm your Aadhaar name, DOB, and active OTP mobile number match before opening Form 49A.',
      },
      {
        stepNumber: 2,
        title: 'Fill Form 49A on Protean or UTIITSL',
        dayBadge: 'Day 1',
        badgeStyle: 'primary',
        circleStyle: 'primary',
        description: 'Choose "Submit digitally through e-KYC & e-Sign (Paperless)" and pay ₹107 (or ₹72 for e-PAN only).',
      },
      {
        stepNumber: 3,
        title: 'Download e-PAN via Email',
        dayBadge: '48 Hours',
        badgeStyle: 'neutral',
        circleStyle: 'navy',
        description: 'Password-protected e-PAN PDF arrives in your inbox (password is DDMMYYYY date of birth).',
      },
      {
        stepNumber: 4,
        title: 'Physical PVC PAN Dispatch',
        dayBadge: 'Day 10–15',
        badgeStyle: 'success',
        circleStyle: 'navy',
        description: `Speed Post delivers your physical PAN card to your ${districtName} Aadhaar address.`,
      },
    ];
  }

  if (serviceId === 'dl') {
    return [
      {
        stepNumber: 1,
        title: 'Apply for Learner Licence on Sarathi',
        dayBadge: 'Day 1',
        badgeStyle: 'success',
        circleStyle: 'success-tint',
        description: `Select ${stateName} & RTO ${dist.rto} on sarathi.parivahan.gov.in and complete Aadhaar e-KYC.`,
      },
      {
        stepNumber: 2,
        title: 'Pass Online Road-Sign LL Test',
        dayBadge: 'Day 1–2',
        badgeStyle: 'primary',
        circleStyle: 'primary',
        description: 'Watch the mandatory safety tutorial and score 9/15 on the online Learner Licence quiz.',
      },
      {
        stepNumber: 3,
        title: 'Complete 30-Day Practice Window',
        dayBadge: 'Day 3–30',
        badgeStyle: 'neutral',
        circleStyle: 'navy',
        description: 'Practice driving with an "L" sticker and a licensed supervisor while waiting for the mandatory 30-day period.',
      },
      {
        stepNumber: 4,
        title: `RTO Driving Test (${dist.rto}) & DL Dispatch`,
        dayBadge: 'Day 31–45',
        badgeStyle: 'success',
        circleStyle: 'navy',
        description: `Appear for the track skill test at ${districtName} RTO (${dist.rto}); smart-card DL arrives via post.`,
      },
    ];
  }

  // Passport
  return [
    {
      stepNumber: 1,
      title: 'Register & Fill Form on Passport Seva',
      dayBadge: 'Day 1',
      badgeStyle: 'success',
      circleStyle: 'success-tint',
      description: `Create an ID on passportindia.gov.in, select ${dist.passportCenter}, and pay ₹1,500 (Normal) or ₹3,500 (Tatkaal).`,
    },
    {
      stepNumber: 2,
      title: `Biometric Visit at ${dist.passportCenter}`,
      dayBadge: 'Day 3–7',
      badgeStyle: 'primary',
      circleStyle: 'primary',
      description: 'Carry ARN slip and original documents for photo, fingerprints, and document scanning at Counters A/B/C.',
    },
    {
      stepNumber: 3,
      title: 'Local Police Verification',
      dayBadge: 'Day 8–18',
      badgeStyle: 'neutral',
      circleStyle: 'navy',
      description: `Your ${districtName} local police station verifies residence and identity records (keep original ID ready).`,
    },
    {
      stepNumber: 4,
      title: 'Passport Printing & Speed Post Delivery',
      dayBadge: 'Day 15–30',
      badgeStyle: 'success',
      circleStyle: 'navy',
      description: `Issued under ${region.rpo}; delivered via India Post directly to the applicant.`,
    },
  ];
}

export function getServiceMetadataForLocation(serviceId: ServiceId, stateName: string, districtName: string) {
  const svc = SERVICES[serviceId];
  const region = INDIAN_REGIONS.find((r) => r.name === stateName) || INDIAN_REGIONS[8];
  const districts = getDistrictsForRegion(stateName);
  const dist = districts.find((d) => d.name === districtName) || districts[0];
  const isHP = stateName === 'Himachal Pradesh';

  let auth = svc.issuingOffice;
  let fee = svc.typicalFee;
  let portalOffice = `${region.portal} / ${dist.tehsil}`;

  if (serviceId === 'income') {
    auth = isHP ? 'Tehsildar / e-District HP' : `Tehsildar / ${stateName} e-District`;
    fee = isHP ? '₹15 – ₹50 (LMK)' : '₹15 – ₹50 (Govt/CSC)';
    portalOffice = `${region.portal} / ${dist.tehsil}`;
  } else if (serviceId === 'caste') {
    auth = isHP ? 'SDM / Tehsildar (e-District)' : `SDM / Tehsildar (${stateName})`;
    fee = isHP ? '₹15 – ₹50 (LMK)' : '₹15 – ₹50';
    portalOffice = `${region.portal} / ${dist.tehsil}`;
  } else if (serviceId === 'pan') {
    auth = 'Income Tax Dept / Protean';
    fee = '₹107 (India)';
    portalOffice = 'onlineservices.nsdl.com / UTIITSL';
  } else if (serviceId === 'dl') {
    auth = `District RTO (${dist.rto})`;
    fee = '₹200 (LL) · ₹500–₹700 (DL)';
    portalOffice = `sarathi.parivahan.gov.in / RTO ${dist.rto}`;
  } else if (serviceId === 'passport') {
    auth = `MEA · ${dist.passportCenter}`;
    fee = '₹1,500 (36 pages)';
    portalOffice = `passportindia.gov.in / ${dist.passportCenter}`;
  }

  return {
    auth,
    fee,
    portalOffice,
    timeline: svc.timeline,
    rpo: dist.passportCenter,
    rto: dist.rto,
    tehsil: dist.tehsil,
    portal: region.portal,
  };
}

export const INITIAL_SAVED_APPLICATIONS: SavedApplication[] = [
  {
    id: 'app-hp-shm-inc',
    refCode: 'HP-SHM-INC-2026',
    serviceId: 'income',
    stateName: 'Himachal Pradesh',
    districtName: 'Shimla',
    status: 'ready',
    currentQuestionIndex: 3,
    answers: {
      applicant_status: 'student',
      purpose: 'scholarship',
      residence_type: 'urban',
      income_source: 'salaried_agri',
    },
    conditionalAnswers: {
      scholarship_holder: 'parent',
    },
    checklist: buildPersonalizedChecklist(
      'income',
      'Himachal Pradesh',
      'Shimla',
      {
        applicant_status: 'student',
        purpose: 'scholarship',
        residence_type: 'urban',
        income_source: 'salaried_agri',
      },
      { scholarship_holder: 'parent' }
    ),
    updatedAt: '2026-12-01',
  },
  {
    id: 'app-hp-kng-dl',
    refCode: 'HP-KNG-DL-2026',
    serviceId: 'dl',
    stateName: 'Himachal Pradesh',
    districtName: 'Kangra',
    status: 'draft',
    currentQuestionIndex: 1,
    answers: {
      dl_stage: 'fresh_ll',
      vehicle_class: 'mcwg_lmv',
    },
    conditionalAnswers: {},
    checklist: buildPersonalizedChecklist(
      'dl',
      'Himachal Pradesh',
      'Kangra',
      { dl_stage: 'fresh_ll', vehicle_class: 'mcwg_lmv' },
      {}
    ),
    updatedAt: '2026-11-28',
  },
];
