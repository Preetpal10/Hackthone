export type RoutePage =
  | 'auth'
  | 'home'
  | 'profile'
  | 'documents'
  | 'explore'
  | 'state'
  | 'district'
  | 'service'
  | 'questionnaire'
  | 'review'
  | 'mistake-finder'
  | 'results'
  | 'checklist'
  | 'warnings'
  | 'roadmap'
  | 'my-applications'
  | 'print'
  | 'how-it-works'
  | 'ai-assistant';

export type ServiceId = 'income' | 'caste' | 'pan' | 'dl' | 'passport';

export type ServiceCategory = 'state' | 'central';

export type VerificationStatus =
  | 'Officially verified'
  | 'Variable; check official portal'
  | 'Not verified';

export type ResearchVerificationStatus =
  | 'Verified'
  | 'Not Specified'
  | 'Verification Pending'
  | 'Dynamic'
  | 'Coverage Coming Soon';

export type ChecklistRequirementKind = 'required' | 'conditional';

export interface ServiceSourceRecord {
  serviceName: string;
  requirement: string;
  applicableCategory: string;
  applicableState: string;
  officialSourceUrl: string;
  verificationStatus: VerificationStatus;
  researchStatus?: ResearchVerificationStatus;
  lastVerifiedDate: string;
}

export interface RegionInfo {
  name: string;
  code: string;
  type: 'State' | 'UT' | 'Demo';
  verified: boolean;
  supportedForServices?: boolean;
  coverageStatus?: ResearchVerificationStatus;
  portal: string;
  portalUrl: string;
  rpo: string;
  districtCount: number;
  summaryNote: string;
}

export interface DistrictInfo {
  name: string;
  code: string;
  rto: string;
  tehsil: string;
  passportCenter: string;
  note: string;
}

export interface ServiceDefinition {
  id: ServiceId;
  code: string;
  name: string;
  shortName: string;
  category: ServiceCategory;
  categoryBadge: string;
  badgeVariant: 'primary' | 'success';
  footerBadge: string;
  footerBadgeVariant: 'success' | 'warning';
  purpose: string;
  department: string;
  applicationType: 'Online' | 'Offline' | 'Hybrid';
  requiredProfileInfo: string[];
  shortSummary: string;
  exploreDesc: string;
  issuingOfficeLabel: string;
  issuingOffice: string;
  feeLabel: string;
  typicalFee: string;
  timeline: string;
  officialPortalUrl: string;
  officialPortalLabel: string;
  secondaryPortalUrl?: string;
  secondaryPortalLabel?: string;
  verificationStatus: VerificationStatus;
  lastVerifiedDate: string;
  detailBadge: string;
  detailTitlePrefix: string;
  detailDesc: string;
  requirements: string[];
  questions: QuestionnaireStep[];
}

export interface ConditionalPrompt {
  id: string;
  title: string;
  description: string;
  options: { id: string; label: string }[];
}

export interface QuestionOption {
  id: string;
  label: string;
  conditional?: ConditionalPrompt;
}

export interface QuestionnaireStep {
  id: string;
  title: string;
  helpText: string;
  profileFieldKey?: keyof CitizenProfile;
  options: QuestionOption[];
}

export interface QuestionnaireQuestion {
  step: QuestionnaireStep;
  profileAutoFilledLabel?: string;
  profileAutoFilledValue?: string;
  skipReason?: string;
  isSkipped?: boolean;
}

export interface QuestionnaireAnswer {
  questionId: string;
  optionId: string;
  conditionalId?: string;
  conditionalOptionId?: string;
  source: 'profile' | 'user';
}

export interface ChecklistItem {
  id: string;
  title: string;
  detail: string;
  kind: ChecklistRequirementKind;
  done: boolean;
}

export interface WarningItem {
  id: string;
  severity: 'high' | 'caution' | 'tip';
  badgeText: string;
  title: string;
  description: string;
  howToAvoid?: string;
}

export interface RoadmapStep {
  stepNumber: number;
  title: string;
  dayBadge: string;
  badgeStyle: 'success' | 'primary' | 'neutral';
  circleStyle: 'success-tint' | 'primary' | 'navy';
  description: string;
  officialUrl?: string;
  officialLabel?: string;
}

export interface ServiceLocationMetadata {
  auth: string;
  fee: string;
  feeStatus: VerificationStatus;
  feeBreakdown: string;
  serviceCentreNote: string;
  portalOffice: string;
  timeline: string;
  timelineStatus: VerificationStatus;
  timelineNote: string;
  rpo: string;
  rto: string;
  tehsil: string;
  portal: string;
  officialPortalUrl: string;
  officialPortalLabel: string;
  secondaryPortalUrl?: string;
  secondaryPortalLabel?: string;
  isStateVerified: boolean;
  isStateSupported: boolean;
  coverageLabel: ResearchVerificationStatus;
  verificationStatus: VerificationStatus;
  verificationNote: string;
  lastVerifiedDate: string;
}

export interface SavedApplication {
  id: string;
  refCode: string;
  serviceId: ServiceId;
  stateName: string;
  districtName: string;
  status: 'ready' | 'draft';
  currentQuestionIndex: number;
  answers: Record<string, string>;
  conditionalAnswers: Record<string, string>;
  checklist: ChecklistItem[];
  completedRoadmapSteps?: number[];
  createdAt: string;
  updatedAt: string;
}

// ==================================================
// NEW CITIZEN PROFILE, DOCUMENT VAULT & MISTAKE FINDER TYPES
// ==================================================

export type PreferredLanguage = 'English' | 'Hindi' | 'Punjabi';
export type AddressType = 'Permanent' | 'Current';
export type ApplyingForType = 'self' | 'other';

export interface CitizenProfile {
  fullName: string;
  dateOfBirth: string; // YYYY-MM-DD
  gender: string; // optional
  fatherName: string; // optional
  motherName: string; // optional
  maritalStatus: string; // optional
  nationality: string;
  preferredLanguage: PreferredLanguage;
  state: string;
  district: string;
  cityVillage: string;
  tehsil: string;
  pinCode: string;
  addressType: AddressType;
  samePermanentAndCurrentAddress: boolean;
  occupation: string;
  educationLevel: string; // optional
  incomeSource: string; // optional
  applyingFor: ApplyingForType;
  relationshipWithBeneficiary: string;
  updatedAt: string;
}

export interface ProfileCompletenessResult {
  percentage: number;
  filledCoreCount: number;
  totalCoreCount: number;
  missingCoreFields: { key: keyof CitizenProfile; label: string; section: 'Basic' | 'Residential' | 'Additional' }[];
  missingOptionalFields: { key: keyof CitizenProfile; label: string; reason: string }[];
  calculatedAge: number | null;
}

export type DocumentCategory = 'identity' | 'address' | 'dob' | 'income' | 'caste';

export type DocumentStatus =
  | 'Available'
  | 'Not Available'
  | 'Not Applicable'
  | 'Needs Verification'
  | 'Expired';

export interface DocumentSampleMetadata {
  enteredName?: string;
  enteredFatherName?: string;
  enteredDob?: string;
  enteredState?: string;
  enteredDistrict?: string;
  enteredPin?: string;
  extractionSource?: 'manual' | 'simulated_mock';
  confirmedByUser?: boolean;
}

export interface CitizenDocument {
  id: string;
  category: DocumentCategory;
  name: string;
  description: string;
  status: DocumentStatus;
  expiryDate?: string; // YYYY-MM-DD optional
  notes?: string;
  sampleDetails?: DocumentSampleMetadata;
}

export interface TemporaryUploadPreview {
  docId: string;
  fileName: string;
  fileSizeKb: number;
  fileType: string;
  consentGiven: boolean;
  simulatedFields?: DocumentSampleMetadata;
}

export interface ServiceRequirement {
  id: string;
  title: string;
  category: DocumentCategory | 'form' | 'other';
  mandatory: boolean;
  acceptedDocIds: string[];
  conditionLabel?: string;
  verificationStatus: ResearchVerificationStatus;
}

export interface DocumentCheckResult {
  requirement: ServiceRequirement;
  satisfied: boolean;
  status: 'satisfied' | 'missing' | 'expired' | 'needs_verification' | 'conditional_pending';
  matchedDocuments: CitizenDocument[];
  explanation: string;
}

export type MistakeBucket =
  | 'critical'
  | 'possible_error'
  | 'missing_document'
  | 'confirmation_needed'
  | 'passed';

export type MistakeActionTarget = 'profile' | 'documents' | 'questionnaire' | 'service';

export type KnowledgeVerificationStatus =
  | 'Verified'
  | 'Pending Verification'
  | 'Unavailable'
  | 'Potentially Outdated';

export type WarningPriorityLevel = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'CLEAR';

export interface KnowledgeBaseDocumentRequirement {
  name: string;
  notes: string;
}

export interface KnowledgeBaseConditionalDocument {
  condition: string;
  document: string;
  notes: string;
}

export interface KnowledgeBaseOfficialSource {
  label: string;
  url: string;
}

export interface KnowledgeBaseEntry {
  id: string;
  serviceId: ServiceId;
  serviceName: string;
  category: ServiceCategory;
  state: string;
  district: string;
  issuingAuthority: string;
  eligibilityRequirements: string[];
  requiredDocuments: KnowledgeBaseDocumentRequirement[];
  conditionalDocuments: KnowledgeBaseConditionalDocument[];
  applicationProcedure: string[];
  fees: string;
  processingTime: string;
  officialSources: KnowledgeBaseOfficialSource[];
  lastVerifiedDate: string;
  verificationStatus: KnowledgeVerificationStatus;
  verificationNote: string;
}

export interface MistakeFinding {
  id: string;
  bucket: MistakeBucket;
  priorityLevel?: WarningPriorityLevel;
  category: 'Profile Consistency' | 'Document Requirement' | 'Document Content' | 'Eligibility & State Rule';
  title: string;
  description: string;
  recommendation: string;
  actionTarget?: MistakeActionTarget;
  actionLabel?: string;
  fieldOrDocRef?: string;
}

export type OverallReadinessStatus =
  | 'Ready to Prepare'
  | 'Needs Attention'
  | 'Action Required (Critical Issues)';

export interface MistakeFinderReport {
  generatedAt: string;
  serviceId: ServiceId;
  stateName: string;
  districtName: string;
  overallStatus: OverallReadinessStatus;
  readinessScore: number;
  priorityCounts?: Record<WarningPriorityLevel, number>;
  totalWarningsCount?: number;
  knowledgeBaseEntry?: KnowledgeBaseEntry;
  criticalIssues: MistakeFinding[];
  possibleErrors: MistakeFinding[];
  missingDocuments: MistakeFinding[];
  confirmationNeeded: MistakeFinding[];
  passedChecks: MistakeFinding[];
  documentChecks: DocumentCheckResult[];
  recommendedActions: {
    id: string;
    label: string;
    target: MistakeActionTarget;
    reason: string;
  }[];
}

export interface ApplicationReadiness {
  serviceId: ServiceId;
  estimatedScore: number;
  label: 'High Readiness' | 'Moderate Readiness' | 'Needs Preparation' | 'Coverage Coming Soon';
  readyItems: number;
  totalItems: number;
  missingSummary: string[];
}

export interface AiAssistantStatus {
  enabled: boolean;
  modeLabel: string;
  headline: string;
  capabilities: { title: string; description: string }[];
  privacyRules: string[];
}

export interface AiCitizenAdvisorRequest {
  question: string;
  stateName: string;
  districtName?: string;
  preferredLanguage?: PreferredLanguage;
  profileContext?: {
    occupation?: string;
    educationLevel?: string;
    incomeSource?: string;
    applyingFor?: ApplyingForType;
    ageYears?: number | null;
  };
}

export interface AiCitizenAdvisorResponse {
  isRelevantToGovernmentServices: boolean;
  recommendedServiceId: ServiceId | null;
  understandingYourSituation: string;
  recommendedService: string;
  whyThisService: string;
  eligibilityInformation: string[];
  requiredDocuments: string[];
  recommendedActionPlan: string[];
  officialSources: KnowledgeBaseOfficialSource[];
  nextStep: string;
  verificationStatus: KnowledgeVerificationStatus;
  lastVerifiedDate: string;
  uncertaintyNote: string;
  disclaimer: string;
}

export interface AiEarlyWarningItem {
  title: string;
  priority: WarningPriorityLevel;
  category: string;
  explanation: string;
  recommendedCorrection: string;
}

export interface AiEarlyWarningRequest {
  serviceId: ServiceId;
  stateName: string;
  districtName: string;
  preferredLanguage?: PreferredLanguage;
  answers: Record<string, string>;
  conditionalAnswers: Record<string, string>;
  profileSummary: {
    completenessPct: number;
    hasFullName: boolean;
    ageYears: number | null;
    hasPinCode: boolean;
    stateMatchesApplication: boolean;
    districtMatchesApplication: boolean;
    addressType: AddressType;
    samePermanentAndCurrentAddress: boolean;
    hasFatherName: boolean;
    occupation: string;
    educationLevel: string;
  };
  readinessScore: number;
  overallStatus: OverallReadinessStatus;
  deterministicFindings: {
    priority: WarningPriorityLevel;
    category: string;
    title: string;
    description: string;
    recommendation: string;
  }[];
  documentChecks: {
    title: string;
    mandatory: boolean;
    status: string;
    explanation: string;
  }[];
}

export interface AiEarlyWarningResponse {
  overallReadinessLevel: WarningPriorityLevel;
  overallApplicationReadinessSummary: string;
  totalWarnings: number;
  criticalWarnings: number;
  prioritizedWarnings: AiEarlyWarningItem[];
  missingDocuments: string[];
  potentialMismatches: string[];
  incompleteInformation: string[];
  recommendedCorrections: string[];
  requirementChangesNote: string;
  officialSources: KnowledgeBaseOfficialSource[];
  lastRequirementVerificationDate: string;
  verificationStatus: KnowledgeVerificationStatus;
  disclaimer: string;
}

export interface CitizenAccountWorkspace {
  selectedState: string;
  selectedDistrict: string;
  selectedService: ServiceId;
  serviceExplicitlySelected: boolean;
  activeAppId: string;
  questionIndex: number;
  answers: Record<string, string>;
  conditionalAnswers: Record<string, string>;
  checklist: ChecklistItem[];
  checklistOverrides: Record<string, boolean>;
  completedRoadmapSteps: number[];
  savedApps: SavedApplication[];
  profile: CitizenProfile;
  documents: CitizenDocument[];
}

export interface CitizenAccount {
  id: string;
  label: string;
  badge: string;
  isDemo: boolean;
  description: string;
  email?: string;
  username?: string;
  passwordHash?: string;
  demoState?: string;
  demoDistrict?: string;
  demoServiceLabel?: string;
  workspace: CitizenAccountWorkspace;
}
