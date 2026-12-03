import { hashLocalPrototypePassword } from '../services/authService';
import { CitizenAccount, CitizenDocument, CitizenProfile } from '../types';

export function createDocumentVaultTemplate(overrides: Partial<Record<string, Partial<CitizenDocument>>> = {}): CitizenDocument[] {
  const baseDocs: CitizenDocument[] = [
    // Identity Proof
    {
      id: 'doc-aadhaar',
      category: 'identity',
      name: 'Aadhaar Card (Availability & Mobile OTP Status Only)',
      description: 'Never enter Aadhaar numbers. Confirm whether your Aadhaar exists and has updated details.',
      status: 'Not Available',
    },
    {
      id: 'doc-voter-id',
      category: 'identity',
      name: 'Voter ID (EPIC)',
      description: 'Accepted identity and address proof for state and central workflows.',
      status: 'Not Available',
    },
    {
      id: 'doc-existing-pan',
      category: 'identity',
      name: 'Existing PAN Card (Status Only)',
      description: 'Do not enter PAN numbers. Mark Available only if a PAN has already been allotted to you.',
      status: 'Not Applicable',
    },
    {
      id: 'doc-existing-passport',
      category: 'identity',
      name: 'Existing Passport Booklet (Status Only)',
      description: 'Required only for Passport Re-issue or secondary identity proof.',
      status: 'Not Applicable',
    },
    {
      id: 'doc-existing-dl',
      category: 'identity',
      name: 'Existing Learner / Driving Licence (Status Only)',
      description: 'Required when applying for Permanent DL, Renewal, or Duplicate Driving Licence.',
      status: 'Not Applicable',
    },

    // Address / Residence Proof
    {
      id: 'doc-ration-card',
      category: 'address',
      name: 'Ration Card / Parivar Register',
      description: 'Commonly used for district residence, family membership, and state certificate verification.',
      status: 'Not Available',
    },
    {
      id: 'doc-utility-bill',
      category: 'address',
      name: 'Electricity / Water Utility Bill',
      description: 'Recent utility bill in applicant or parent name matching current residential address.',
      status: 'Not Available',
    },
    {
      id: 'doc-rent-agreement',
      category: 'address',
      name: 'Registered Rent Agreement',
      description: 'Applicable if applying from a rented current residence.',
      status: 'Not Applicable',
    },
    {
      id: 'doc-domicile',
      category: 'address',
      name: 'Bonafide / Domicile Certificate',
      description: 'State domicile / permanent residence record where prescribed.',
      status: 'Not Available',
    },

    // Age / Date of Birth Proof
    {
      id: 'doc-birth-cert',
      category: 'dob',
      name: 'Birth Certificate',
      description: 'Issued by Municipal / Gram Panchayat / Registrar of Births & Deaths.',
      status: 'Not Available',
    },
    {
      id: 'doc-class10-cert',
      category: 'dob',
      name: 'Class 10th / Matriculation Certificate',
      description: 'Serves as Date of Birth proof and Non-ECR qualification for Passport.',
      status: 'Not Available',
    },
    {
      id: 'doc-school-leaving',
      category: 'dob',
      name: 'School Leaving / Transfer Certificate',
      description: 'Alternate age/education record where accepted.',
      status: 'Not Applicable',
    },

    // Income Proof
    {
      id: 'doc-income-affidavit',
      category: 'income',
      name: 'Income Self-Declaration / Affidavit',
      description: 'Declaration stating annual family income from all known sources.',
      status: 'Not Available',
    },
    {
      id: 'doc-salary-slip',
      category: 'income',
      name: 'Salary Slip / Employer Income Certificate',
      description: 'Required where prescribed for salaried applicants/households.',
      status: 'Not Applicable',
    },
    {
      id: 'doc-itr',
      category: 'income',
      name: 'Income Tax Return (ITR)',
      description: 'Supporting business/salaried income verification where applicable.',
      status: 'Not Applicable',
    },
    {
      id: 'doc-agri-record',
      category: 'income',
      name: 'Agriculture / Land Revenue Record',
      description: 'Supporting land/horticulture income record where prescribed.',
      status: 'Not Applicable',
    },

    // Category / Caste Proof
    {
      id: 'doc-family-caste-cert',
      category: 'caste',
      name: 'Parent / Relative Existing Caste Certificate',
      description: 'Supporting family lineage proof for SC / ST / OBC verification.',
      status: 'Not Applicable',
    },
    {
      id: 'doc-community-record',
      category: 'caste',
      name: 'Community / Patwari / Parivar Register Caste Proof',
      description: 'Local revenue / community verification extract supporting category claim.',
      status: 'Not Applicable',
    },
    {
      id: 'doc-existing-income-cert',
      category: 'income',
      name: 'Valid Family Income Certificate (for OBC NCL / EWS)',
      description: 'Used when OBC Non-Creamy Layer or EWS verification requires an active income certificate.',
      status: 'Not Applicable',
    },
  ];

  return baseDocs.map((doc) => {
    const patch = overrides[doc.id];
    return patch ? { ...doc, ...patch } : doc;
  });
}

export function createEmptyCitizenProfile(): CitizenProfile {
  return {
    fullName: '',
    dateOfBirth: '',
    gender: '',
    fatherName: '',
    motherName: '',
    maritalStatus: '',
    nationality: 'Indian',
    preferredLanguage: 'English',
    state: 'Himachal Pradesh',
    district: 'Shimla',
    cityVillage: '',
    tehsil: '',
    pinCode: '',
    addressType: 'Permanent',
    samePermanentAndCurrentAddress: true,
    occupation: '',
    educationLevel: '',
    incomeSource: '',
    applyingFor: 'self',
    relationshipWithBeneficiary: 'Self',
    updatedAt: new Date().toISOString().slice(0, 10),
  };
}

export function createInitialDemoAccounts(): CitizenAccount[] {
  // Demo Citizen 1: Rahul Sharma (Pre-configured Early Mistake Finder demo case)
  const rahulProfile: CitizenProfile = {
    fullName: 'Rahul Sharma',
    dateOfBirth: '1999-05-14',
    gender: 'Male',
    fatherName: 'Rajesh Sharma',
    motherName: 'Sunita Sharma',
    maritalStatus: 'Unmarried',
    nationality: 'Indian',
    preferredLanguage: 'Hindi',
    state: 'Himachal Pradesh',
    district: 'Shimla',
    cityVillage: 'Sanjauli, Shimla',
    tehsil: 'Shimla Urban',
    pinCode: '171006',
    addressType: 'Permanent',
    samePermanentAndCurrentAddress: true,
    occupation: 'Private Employee',
    educationLevel: 'Graduate',
    incomeSource: 'Salary',
    applyingFor: 'self',
    relationshipWithBeneficiary: 'Self',
    updatedAt: '2026-12-02',
  };

  const rahulDocs = createDocumentVaultTemplate({
    'doc-aadhaar': {
      status: 'Available',
      sampleDetails: {
        enteredName: 'Rahul Sharma',
        enteredDob: '1999-05-14',
        enteredState: 'Himachal Pradesh',
        enteredDistrict: 'Shimla',
        enteredPin: '171006',
        extractionSource: 'manual',
        confirmedByUser: true,
      },
    },
    'doc-ration-card': {
      status: 'Available',
      notes: 'Family Ration Card shows initial "Rahul S."',
      sampleDetails: {
        enteredName: 'Rahul S.',
        enteredState: 'Himachal Pradesh',
        enteredDistrict: 'Shimla',
        enteredPin: '171006',
        extractionSource: 'manual',
        confirmedByUser: true,
      },
    },
    'doc-class10-cert': {
      status: 'Available',
      sampleDetails: {
        enteredName: 'Rahul Sharma',
        enteredDob: '1999-05-14',
        extractionSource: 'manual',
        confirmedByUser: true,
      },
    },
    'doc-income-affidavit': {
      status: 'Not Available',
      notes: 'Needs preparation before filing on HimSeva',
    },
    'doc-salary-slip': {
      status: 'Available',
    },
  });

  // Demo Citizen 2: Aman Kumar (Kangra · Caste Certificate SC)
  const amanProfile: CitizenProfile = {
    fullName: 'Aman Kumar',
    dateOfBirth: '2001-08-22',
    gender: 'Male',
    fatherName: 'Suresh Kumar',
    motherName: 'Kamla Devi',
    maritalStatus: 'Unmarried',
    nationality: 'Indian',
    preferredLanguage: 'English',
    state: 'Himachal Pradesh',
    district: 'Kangra',
    cityVillage: 'Palampur',
    tehsil: 'Palampur',
    pinCode: '176061',
    addressType: 'Permanent',
    samePermanentAndCurrentAddress: true,
    occupation: 'Student',
    educationLevel: 'Graduate',
    incomeSource: 'Family / Scholarship',
    applyingFor: 'self',
    relationshipWithBeneficiary: 'Self',
    updatedAt: '2026-12-02',
  };

  const amanDocs = createDocumentVaultTemplate({
    'doc-aadhaar': {
      status: 'Available',
      sampleDetails: {
        enteredName: 'Aman Kumar',
        enteredDob: '2001-08-22',
        enteredState: 'Himachal Pradesh',
        enteredDistrict: 'Kangra',
        enteredPin: '176061',
        extractionSource: 'manual',
        confirmedByUser: true,
      },
    },
    'doc-domicile': {
      status: 'Available',
      sampleDetails: {
        enteredName: 'Aman Kumar',
        enteredState: 'Himachal Pradesh',
        enteredDistrict: 'Kangra',
        enteredPin: '176061',
        extractionSource: 'manual',
        confirmedByUser: true,
      },
    },
    'doc-class10-cert': {
      status: 'Available',
    },
    'doc-community-record': {
      status: 'Not Available',
      notes: 'Parivar Register extract from Panchayat pending',
    },
    'doc-family-caste-cert': {
      status: 'Available',
      notes: 'Father certificate copy available for lineage reference',
    },
  });

  // Demo Citizen 3: Simran Verma (Mandi · Passport Fresh Adult Normal)
  const simranProfile: CitizenProfile = {
    fullName: 'Simran Verma',
    dateOfBirth: '1997-11-03',
    gender: 'Female',
    fatherName: 'Harish Verma',
    motherName: 'Meena Verma',
    maritalStatus: 'Unmarried',
    nationality: 'Indian',
    preferredLanguage: 'English',
    state: 'Himachal Pradesh',
    district: 'Mandi',
    cityVillage: 'Sundernagar',
    tehsil: 'Sundernagar',
    pinCode: '175018',
    addressType: 'Permanent',
    samePermanentAndCurrentAddress: true,
    occupation: 'Self-Employed',
    educationLevel: 'Postgraduate',
    incomeSource: 'Business / Self-Employed',
    applyingFor: 'self',
    relationshipWithBeneficiary: 'Self',
    updatedAt: '2026-12-02',
  };

  const simranDocs = createDocumentVaultTemplate({
    'doc-aadhaar': {
      status: 'Available',
      sampleDetails: {
        enteredName: 'Simran Verma',
        enteredDob: '1997-11-03',
        enteredState: 'Himachal Pradesh',
        enteredDistrict: 'Mandi',
        enteredPin: '175018',
        extractionSource: 'manual',
        confirmedByUser: true,
      },
    },
    'doc-utility-bill': {
      status: 'Available',
      sampleDetails: {
        enteredName: 'Simran Verma',
        enteredState: 'Himachal Pradesh',
        enteredDistrict: 'Mandi',
        enteredPin: '175018',
        extractionSource: 'manual',
        confirmedByUser: true,
      },
    },
    'doc-class10-cert': {
      status: 'Available',
      sampleDetails: {
        enteredName: 'Simran Verma',
        enteredDob: '1997-11-03',
        extractionSource: 'manual',
        confirmedByUser: true,
      },
    },
    'doc-birth-cert': {
      status: 'Available',
    },
  });

  return [
    {
      id: 'demo-rahul',
      label: 'Rahul Sharma',
      badge: 'Demo · Shimla (Income)',
      isDemo: true,
      email: 'rahul.sharma@sevapath.demo',
      username: 'rahul',
      passwordHash: hashLocalPrototypePassword('demo123'),
      demoState: 'Himachal Pradesh',
      demoDistrict: 'Shimla',
      demoServiceLabel: 'Income Certificate',
      description: 'Income Certificate applicant in Shimla with sample name variation & missing affidavit check.',
      workspace: {
        selectedState: 'Himachal Pradesh',
        selectedDistrict: 'Shimla',
        selectedService: 'income',
        serviceExplicitlySelected: true,
        activeAppId: 'app-rahul-inc-2026',
        questionIndex: 0,
        answers: {
          purpose: 'general',
          income_source: 'salary',
          residence_proof: 'available',
          income_affidavit: 'not_available',
          residence_type: 'urban',
        },
        conditionalAnswers: {},
        checklist: [],
        checklistOverrides: {},
        completedRoadmapSteps: [],
        savedApps: [
          {
            id: 'app-rahul-inc-2026',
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
              income_affidavit: 'not_available',
              residence_type: 'urban',
            },
            conditionalAnswers: {},
            checklist: [],
            completedRoadmapSteps: [],
            createdAt: '2026-12-01',
            updatedAt: '2026-12-02',
          },
        ],
        profile: rahulProfile,
        documents: rahulDocs,
      },
    },
    {
      id: 'demo-aman',
      label: 'Aman Kumar',
      badge: 'Demo · Kangra (Caste SC)',
      isDemo: true,
      email: 'aman.kumar@sevapath.demo',
      username: 'aman',
      passwordHash: hashLocalPrototypePassword('demo123'),
      demoState: 'Himachal Pradesh',
      demoDistrict: 'Kangra',
      demoServiceLabel: 'Caste Certificate',
      description: 'SC Caste Certificate applicant in Kangra with Parivar Register check.',
      workspace: {
        selectedState: 'Himachal Pradesh',
        selectedDistrict: 'Kangra',
        selectedService: 'caste',
        serviceExplicitlySelected: true,
        activeAppId: 'app-aman-cst-2026',
        questionIndex: 2,
        answers: {
          category_type: 'sc',
          usage_scope: 'state',
          supporting_evidence: 'not_available',
          residence_proof: 'available',
        },
        conditionalAnswers: {},
        checklist: [],
        checklistOverrides: {},
        completedRoadmapSteps: [],
        savedApps: [
          {
            id: 'app-aman-cst-2026',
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
            checklist: [],
            completedRoadmapSteps: [],
            createdAt: '2026-12-01',
            updatedAt: '2026-12-02',
          },
        ],
        profile: amanProfile,
        documents: amanDocs,
      },
    },
    {
      id: 'demo-simran',
      label: 'Simran Verma',
      badge: 'Demo · Mandi (Passport)',
      isDemo: true,
      email: 'simran.verma@sevapath.demo',
      username: 'simran',
      passwordHash: hashLocalPrototypePassword('demo123'),
      demoState: 'Himachal Pradesh',
      demoDistrict: 'Mandi',
      demoServiceLabel: 'Passport',
      description: 'Fresh Adult Passport applicant in Mandi under RPO Shimla jurisdiction.',
      workspace: {
        selectedState: 'Himachal Pradesh',
        selectedDistrict: 'Mandi',
        selectedService: 'passport',
        serviceExplicitlySelected: true,
        activeAppId: 'app-simran-psp-2026',
        questionIndex: 4,
        answers: {
          passport_type: 'fresh',
          applicant_category: 'adult',
          scheme_speed: 'normal',
          docs_ready: 'available',
          education_ecr: 'matric_pass',
        },
        conditionalAnswers: {},
        checklist: [],
        checklistOverrides: {},
        completedRoadmapSteps: [],
        savedApps: [
          {
            id: 'app-simran-psp-2026',
            refCode: 'HP-MND-PSP-2026',
            serviceId: 'passport',
            stateName: 'Himachal Pradesh',
            districtName: 'Mandi',
            status: 'ready',
            currentQuestionIndex: 4,
            answers: {
              passport_type: 'fresh',
              applicant_category: 'adult',
              scheme_speed: 'normal',
              docs_ready: 'available',
              education_ecr: 'matric_pass',
            },
            conditionalAnswers: {},
            checklist: [],
            completedRoadmapSteps: [],
            createdAt: '2026-12-01',
            updatedAt: '2026-12-02',
          },
        ],
        profile: simranProfile,
        documents: simranDocs,
      },
    },
  ];
}
