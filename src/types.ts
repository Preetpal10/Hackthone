export type RoutePage =
  | 'home'
  | 'explore'
  | 'state'
  | 'district'
  | 'service'
  | 'questionnaire'
  | 'review'
  | 'results'
  | 'checklist'
  | 'warnings'
  | 'roadmap'
  | 'my-applications'
  | 'print'
  | 'how-it-works';

export type ServiceId = 'income' | 'caste' | 'pan' | 'dl' | 'passport';

export type ServiceCategory = 'state' | 'central';

export interface RegionInfo {
  name: string;
  code: string;
  type: 'State' | 'UT' | 'Demo';
  portal: string;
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
  shortSummary: string;
  exploreDesc: string;
  issuingOfficeLabel: string;
  issuingOffice: string;
  feeLabel: string;
  typicalFee: string;
  timeline: string;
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
  options: QuestionOption[];
}

export interface ChecklistItem {
  id: string;
  title: string;
  detail: string;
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
  updatedAt: string;
}
