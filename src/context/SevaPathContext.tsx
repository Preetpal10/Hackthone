import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  createDocumentVaultTemplate,
  createEmptyCitizenProfile,
  createInitialDemoAccounts,
} from '../data/demoAccountsData';
import {
  buildPersonalizedChecklist,
  generateRefCode,
  getDistrictsForRegion,
  INDIAN_REGIONS,
  SERVICES,
} from '../data/sevapathData';
import { isSupportedServiceState } from '../data/stateRulesData';
import {
  findAccountByIdentifier,
  hashLocalPrototypePassword,
  normalizeIdentifier,
  validateRegistrationInput,
  verifyLocalPrototypePassword,
} from '../services/authService';
import { sanitizeSampleMetadataForStorage } from '../services/documentService';
import { runEarlyMistakeFinder } from '../services/mistakeFinderService';
import { evaluateProfileCompleteness } from '../services/profileService';
import { deriveAnswersFromProfileAndVault } from '../services/questionnaireService';
import {
  ChecklistItem,
  CitizenAccount,
  CitizenAccountWorkspace,
  CitizenDocument,
  CitizenProfile,
  DocumentSampleMetadata,
  DocumentStatus,
  MistakeFinderReport,
  ProfileCompletenessResult,
  RoutePage,
  SavedApplication,
  ServiceId,
  TemporaryUploadPreview,
} from '../types';

const STORAGE_KEY = 'sevapath_workspace_v3';
const SCHEMA_VERSION = 3;

const VALID_PAGES: RoutePage[] = [
  'auth',
  'home',
  'profile',
  'documents',
  'explore',
  'state',
  'district',
  'service',
  'questionnaire',
  'review',
  'mistake-finder',
  'results',
  'checklist',
  'warnings',
  'roadmap',
  'my-applications',
  'print',
  'how-it-works',
  'ai-assistant',
];

const VALID_SERVICE_IDS: ServiceId[] = ['income', 'caste', 'pan', 'dl', 'passport'];

interface PersistedMultiAccountStore {
  schemaVersion: number;
  isLoggedIn: boolean;
  activeAccountId: string;
  accounts: CitizenAccount[];
}

interface SevaPathContextValue {
  page: RoutePage;
  invalidRouteAttempt: string | null;
  clearInvalidRoute: () => void;
  navigate: (target: RoutePage) => void;
  pendingServiceRoute: ServiceId | null;
  // Multi-account & demo citizens
  isLoggedIn: boolean;
  accounts: CitizenAccount[];
  activeAccount: CitizenAccount;
  activeAccountId: string;
  loginAccount: (accountId: string, options?: { keepCurrentPage?: boolean }) => void;
  loginWithCredentials: (identifier: string, password: string) => { ok: boolean; error?: string };
  registerAccount: (params: {
    fullName: string;
    email: string;
    password: string;
  }) => { ok: boolean; error?: string };
  logout: () => void;
  switchAccount: (accountId: string) => void;
  createNewAccount: (fullName?: string) => void;
  // Profile & Documents
  profile: CitizenProfile;
  profileCompleteness: ProfileCompletenessResult;
  updateProfile: (patch: Partial<CitizenProfile>) => void;
  documents: CitizenDocument[];
  updateDocumentStatus: (
    docId: string,
    status: DocumentStatus,
    extra?: { expiryDate?: string; notes?: string }
  ) => void;
  updateDocumentSampleDetails: (docId: string, details: DocumentSampleMetadata | undefined) => void;
  temporaryUploads: Record<string, TemporaryUploadPreview>;
  setTemporaryUpload: (docId: string, preview: TemporaryUploadPreview | null) => void;
  // Application state
  selectedState: string;
  setSelectedState: (stateName: string) => void;
  selectedDistrict: string;
  setSelectedDistrict: (districtName: string) => void;
  selectedService: ServiceId;
  serviceExplicitlySelected: boolean;
  selectService: (serviceId: ServiceId) => void;
  questionIndex: number;
  setQuestionIndex: (idx: number) => void;
  answers: Record<string, string>;
  conditionalAnswers: Record<string, string>;
  setAnswer: (questionId: string, optionId: string) => void;
  setConditionalAnswer: (conditionalId: string, optionId: string) => void;
  checklist: ChecklistItem[];
  toggleChecklistItem: (itemId: string) => void;
  completedRoadmapSteps: number[];
  toggleRoadmapStep: (stepNumber: number) => void;
  activeRefCode: string;
  savedApps: SavedApplication[];
  saveDraftAndGoDashboard: () => void;
  generatePersonalizedPath: () => void;
  saveRoadmapAndGoDashboard: () => void;
  resumeApplication: (appId: string, targetPage?: RoutePage) => void;
  startNewApplication: (presetServiceId?: ServiceId) => void;
  startServiceFromCatalog: (serviceId: ServiceId, target?: 'service' | 'questionnaire') => void;
  checkPathAgain: (appId?: string) => void;
  deleteSavedApplication: (appId: string) => void;
  // Early Mistake Finder
  mistakeFinderReport: MistakeFinderReport;
  mistakeCheckRunCount: number;
  rerunMistakeFinder: () => void;
}

const SevaPathContext = createContext<SevaPathContextValue | null>(null);

function getTodayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

function createUniqueAppId(): string {
  return `app-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

function generateUniqueRefCode(
  stateName: string,
  districtName: string,
  serviceId: ServiceId,
  savedApps: SavedApplication[],
  existingAppId?: string
): string {
  const base = generateRefCode(stateName, districtName, serviceId);
  const others = savedApps.filter((a) => a.id !== existingAppId);
  if (!others.some((a) => a.refCode === base)) {
    return base;
  }
  let counter = 2;
  while (others.some((a) => a.refCode === `${base}-${counter}`)) {
    counter += 1;
  }
  return `${base}-${counter}`;
}

function getDefaultAnswers(serviceId: ServiceId): Record<string, string> {
  const svc = SERVICES[serviceId];
  const defaults: Record<string, string> = {};
  svc.questions.forEach((q) => {
    if (q.options.length > 0) {
      const notAvailOpt = q.options.find((o) => o.id === 'not_available');
      defaults[q.id] = notAvailOpt ? notAvailOpt.id : q.options[0].id;
    }
  });
  return defaults;
}

function getDefaultConditionalAnswers(
  serviceId: ServiceId,
  answers?: Record<string, string>
): Record<string, string> {
  const svc = SERVICES[serviceId];
  const defaults: Record<string, string> = {};
  svc.questions.forEach((q) => {
    const selectedId = answers?.[q.id] || q.options[0]?.id;
    const chosenOpt = q.options.find((o) => o.id === selectedId) || q.options[0];
    if (chosenOpt?.conditional && chosenOpt.conditional.options.length > 0) {
      defaults[chosenOpt.conditional.id] = chosenOpt.conditional.options[0].id;
    }
  });
  return defaults;
}

function isValidServiceId(val: unknown): val is ServiceId {
  return typeof val === 'string' && VALID_SERVICE_IDS.includes(val as ServiceId);
}

function sanitizeDistrictForState(stateName: string, districtName: unknown): string {
  if (!isSupportedServiceState(stateName)) {
    return 'Coverage Coming Soon';
  }
  const districts = getDistrictsForRegion(stateName);
  if (typeof districtName === 'string' && districts.some((d) => d.name === districtName)) {
    return districtName;
  }
  return districts.find((d) => d.name === 'Shimla')?.name || districts[0]?.name || 'Shimla';
}

function sanitizeChecklist(raw: unknown, fallback: ChecklistItem[]): ChecklistItem[] {
  if (!Array.isArray(raw) || raw.length === 0) return fallback;
  const cleaned: ChecklistItem[] = [];
  for (const item of raw) {
    if (
      item &&
      typeof item === 'object' &&
      typeof (item as ChecklistItem).id === 'string' &&
      typeof (item as ChecklistItem).title === 'string' &&
      typeof (item as ChecklistItem).detail === 'string'
    ) {
      cleaned.push({
        id: (item as ChecklistItem).id,
        title: (item as ChecklistItem).title,
        detail: (item as ChecklistItem).detail,
        kind: (item as ChecklistItem).kind === 'conditional' ? 'conditional' : 'required',
        done: Boolean((item as ChecklistItem).done),
      });
    }
  }
  return cleaned.length > 0 ? cleaned : fallback;
}

function sanitizeRecord(raw: unknown): Record<string, string> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const result: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof v === 'string') {
      result[k] = v;
    }
  }
  return result;
}

function sanitizeBooleanRecord(raw: unknown): Record<string, boolean> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const result: Record<string, boolean> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof v === 'boolean') {
      result[k] = v;
    }
  }
  return result;
}

function sanitizeProfile(raw: unknown, fallback: CitizenProfile): CitizenProfile {
  if (!raw || typeof raw !== 'object') return fallback;
  const p = raw as Partial<CitizenProfile>;
  const stateName =
    typeof p.state === 'string' && INDIAN_REGIONS.some((r) => r.name === p.state)
      ? p.state
      : fallback.state;
  const district = sanitizeDistrictForState(stateName, p.district ?? fallback.district);
  return {
    fullName: typeof p.fullName === 'string' ? p.fullName : fallback.fullName,
    dateOfBirth: typeof p.dateOfBirth === 'string' ? p.dateOfBirth : fallback.dateOfBirth,
    gender: typeof p.gender === 'string' ? p.gender : fallback.gender,
    fatherName: typeof p.fatherName === 'string' ? p.fatherName : fallback.fatherName,
    motherName: typeof p.motherName === 'string' ? p.motherName : fallback.motherName,
    maritalStatus: typeof p.maritalStatus === 'string' ? p.maritalStatus : fallback.maritalStatus,
    nationality: typeof p.nationality === 'string' && p.nationality ? p.nationality : fallback.nationality,
    preferredLanguage:
      p.preferredLanguage === 'Hindi' || p.preferredLanguage === 'Punjabi'
        ? p.preferredLanguage
        : 'English',
    state: stateName,
    district,
    cityVillage: typeof p.cityVillage === 'string' ? p.cityVillage : fallback.cityVillage,
    tehsil: typeof p.tehsil === 'string' ? p.tehsil : fallback.tehsil,
    pinCode: typeof p.pinCode === 'string' ? p.pinCode : fallback.pinCode,
    addressType: p.addressType === 'Current' ? 'Current' : 'Permanent',
    samePermanentAndCurrentAddress:
      typeof p.samePermanentAndCurrentAddress === 'boolean'
        ? p.samePermanentAndCurrentAddress
        : fallback.samePermanentAndCurrentAddress,
    occupation: typeof p.occupation === 'string' ? p.occupation : fallback.occupation,
    educationLevel: typeof p.educationLevel === 'string' ? p.educationLevel : fallback.educationLevel,
    incomeSource: typeof p.incomeSource === 'string' ? p.incomeSource : fallback.incomeSource,
    applyingFor: p.applyingFor === 'other' ? 'other' : 'self',
    relationshipWithBeneficiary:
      typeof p.relationshipWithBeneficiary === 'string'
        ? p.relationshipWithBeneficiary
        : fallback.relationshipWithBeneficiary,
    updatedAt: typeof p.updatedAt === 'string' ? p.updatedAt : getTodayIsoDate(),
  };
}

function sanitizeDocuments(raw: unknown, fallback: CitizenDocument[]): CitizenDocument[] {
  if (!Array.isArray(raw) || raw.length === 0) return fallback;
  const validStatuses: DocumentStatus[] = [
    'Available',
    'Not Available',
    'Not Applicable',
    'Needs Verification',
    'Expired',
  ];
  const byId = new Map<string, CitizenDocument>();
  fallback.forEach((d) => byId.set(d.id, d));

  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const d = item as Partial<CitizenDocument>;
    if (typeof d.id !== 'string' || !byId.has(d.id)) continue;
    const base = byId.get(d.id)!;
    byId.set(d.id, {
      ...base,
      status: validStatuses.includes(d.status as DocumentStatus) ? (d.status as DocumentStatus) : base.status,
      expiryDate: typeof d.expiryDate === 'string' ? d.expiryDate : base.expiryDate,
      notes: typeof d.notes === 'string' ? d.notes : base.notes,
      sampleDetails: d.sampleDetails ? sanitizeSampleMetadataForStorage(d.sampleDetails) : base.sampleDetails,
    });
  }
  return Array.from(byId.values());
}

function sanitizeRoadmapSteps(raw: unknown): number[] {
  if (!Array.isArray(raw)) return [];
  return Array.from(
    new Set(raw.filter((n): n is number => typeof n === 'number' && Number.isInteger(n) && n >= 1 && n <= 10))
  );
}

function rebuildChecklistWithOverrides(
  serviceId: ServiceId,
  stateName: string,
  districtName: string,
  answers: Record<string, string>,
  conditionalAnswers: Record<string, string>,
  documents: CitizenDocument[],
  overrides: Record<string, boolean>
): ChecklistItem[] {
  const base = buildPersonalizedChecklist(
    serviceId,
    stateName,
    districtName,
    answers,
    conditionalAnswers,
    documents
  );
  return base.map((item) =>
    Object.prototype.hasOwnProperty.call(overrides, item.id)
      ? { ...item, done: overrides[item.id] }
      : item
  );
}

function hydrateDemoAccount(acc: CitizenAccount): CitizenAccount {
  const ws = acc.workspace;
  const hydratedChecklist =
    ws.checklist.length > 0
      ? ws.checklist
      : buildPersonalizedChecklist(
          ws.selectedService,
          ws.selectedState,
          ws.selectedDistrict,
          ws.answers,
          ws.conditionalAnswers,
          ws.documents
        );
  const hydratedSavedApps = ws.savedApps.map((app) => ({
    ...app,
    completedRoadmapSteps: sanitizeRoadmapSteps(app.completedRoadmapSteps),
    createdAt: app.createdAt || app.updatedAt || getTodayIsoDate(),
    checklist:
      app.checklist.length > 0
        ? app.checklist
        : buildPersonalizedChecklist(
            app.serviceId,
            app.stateName,
            app.districtName,
            app.answers,
            app.conditionalAnswers,
            ws.documents
          ),
  }));
  return {
    ...acc,
    workspace: {
      ...ws,
      completedRoadmapSteps: sanitizeRoadmapSteps(ws.completedRoadmapSteps),
      checklist: hydratedChecklist,
      savedApps: hydratedSavedApps,
    },
  };
}

function sanitizeSavedApps(
  raw: unknown,
  fallback: SavedApplication[],
  documents?: CitizenDocument[]
): SavedApplication[] {
  if (!Array.isArray(raw)) return fallback;
  const valid: SavedApplication[] = [];
  for (const entry of raw) {
    if (!entry || typeof entry !== 'object') continue;
    const app = entry as Partial<SavedApplication>;
    if (!isValidServiceId(app.serviceId)) continue;
    const stateName =
      typeof app.stateName === 'string' && INDIAN_REGIONS.some((r) => r.name === app.stateName)
        ? app.stateName
        : 'Himachal Pradesh';
    const districtName = sanitizeDistrictForState(stateName, app.districtName);
    const answers = { ...getDefaultAnswers(app.serviceId), ...sanitizeRecord(app.answers) };
    const conditionalAnswers = {
      ...getDefaultConditionalAnswers(app.serviceId, answers),
      ...sanitizeRecord(app.conditionalAnswers),
    };
    const fallbackChecklist = buildPersonalizedChecklist(
      app.serviceId,
      stateName,
      districtName,
      answers,
      conditionalAnswers,
      documents
    );
    const updatedAt = typeof app.updatedAt === 'string' && app.updatedAt ? app.updatedAt : getTodayIsoDate();
    valid.push({
      id: typeof app.id === 'string' && app.id ? app.id : `app-${Date.now()}-${valid.length}`,
      refCode:
        typeof app.refCode === 'string' && app.refCode
          ? app.refCode
          : generateRefCode(stateName, districtName, app.serviceId),
      serviceId: app.serviceId,
      stateName,
      districtName,
      status: app.status === 'ready' ? 'ready' : 'draft',
      currentQuestionIndex:
        typeof app.currentQuestionIndex === 'number'
          ? Math.min(Math.max(0, app.currentQuestionIndex), SERVICES[app.serviceId].questions.length - 1)
          : 0,
      answers,
      conditionalAnswers,
      checklist: sanitizeChecklist(app.checklist, fallbackChecklist),
      completedRoadmapSteps: sanitizeRoadmapSteps(app.completedRoadmapSteps),
      createdAt: typeof app.createdAt === 'string' && app.createdAt ? app.createdAt : updatedAt,
      updatedAt,
    });
  }
  return valid;
}

function createInitialStore(): PersistedMultiAccountStore {
  const demoAccounts = createInitialDemoAccounts().map(hydrateDemoAccount);
  return {
    schemaVersion: SCHEMA_VERSION,
    isLoggedIn: false,
    activeAccountId: demoAccounts[0].id,
    accounts: demoAccounts,
  };
}

function sanitizeWorkspace(
  raw: unknown,
  fallback: CitizenAccountWorkspace
): CitizenAccountWorkspace {
  if (!raw || typeof raw !== 'object') return fallback;
  const w = raw as Partial<CitizenAccountWorkspace>;
  const selectedService = isValidServiceId(w.selectedService) ? w.selectedService : fallback.selectedService;
  const selectedState =
    typeof w.selectedState === 'string' && INDIAN_REGIONS.some((r) => r.name === w.selectedState)
      ? w.selectedState
      : fallback.selectedState;
  const selectedDistrict = sanitizeDistrictForState(selectedState, w.selectedDistrict ?? fallback.selectedDistrict);
  const documents = sanitizeDocuments(w.documents, fallback.documents);
  const answers = { ...getDefaultAnswers(selectedService), ...sanitizeRecord(w.answers) };
  const conditionalAnswers = {
    ...getDefaultConditionalAnswers(selectedService, answers),
    ...sanitizeRecord(w.conditionalAnswers),
  };
  const fallbackChecklist = buildPersonalizedChecklist(
    selectedService,
    selectedState,
    selectedDistrict,
    answers,
    conditionalAnswers,
    documents
  );

  return {
    selectedState,
    selectedDistrict,
    selectedService,
    serviceExplicitlySelected:
      typeof w.serviceExplicitlySelected === 'boolean'
        ? w.serviceExplicitlySelected
        : fallback.serviceExplicitlySelected,
    activeAppId: typeof w.activeAppId === 'string' ? w.activeAppId : fallback.activeAppId,
    questionIndex:
      typeof w.questionIndex === 'number'
        ? Math.min(Math.max(0, w.questionIndex), SERVICES[selectedService].questions.length - 1)
        : 0,
    answers,
    conditionalAnswers,
    checklist: sanitizeChecklist(w.checklist, fallbackChecklist),
    checklistOverrides: sanitizeBooleanRecord(w.checklistOverrides),
    completedRoadmapSteps: sanitizeRoadmapSteps(w.completedRoadmapSteps),
    savedApps: sanitizeSavedApps(w.savedApps, fallback.savedApps, documents),
    profile: sanitizeProfile(w.profile, fallback.profile),
    documents,
  };
}

function loadStore(): PersistedMultiAccountStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialStore();
    const parsed = JSON.parse(raw) as Partial<PersistedMultiAccountStore>;
    if (parsed.schemaVersion !== SCHEMA_VERSION || !Array.isArray(parsed.accounts) || parsed.accounts.length === 0) {
      return createInitialStore();
    }

    const demoDefaults = createInitialDemoAccounts().map(hydrateDemoAccount);
    const defaultById = new Map(demoDefaults.map((d) => [d.id, d]));

    const cleanedAccounts: CitizenAccount[] = [];
    for (const rawAcc of parsed.accounts) {
      if (!rawAcc || typeof rawAcc !== 'object' || typeof rawAcc.id !== 'string') continue;
      const baseFallback = defaultById.get(rawAcc.id) || {
        id: rawAcc.id,
        label: typeof rawAcc.label === 'string' && rawAcc.label ? rawAcc.label : 'Citizen Account',
        badge: typeof rawAcc.badge === 'string' ? rawAcc.badge : 'Custom Citizen',
        isDemo: Boolean(rawAcc.isDemo),
        description: typeof rawAcc.description === 'string' ? rawAcc.description : 'Personal citizen workspace',
        workspace: {
          selectedState: 'Himachal Pradesh',
          selectedDistrict: 'Shimla',
          selectedService: 'income' as ServiceId,
          serviceExplicitlySelected: false,
          activeAppId: '',
          questionIndex: 0,
          answers: getDefaultAnswers('income'),
          conditionalAnswers: {},
          checklist: [],
          checklistOverrides: {},
          completedRoadmapSteps: [],
          savedApps: [],
          profile: createEmptyCitizenProfile(),
          documents: createDocumentVaultTemplate(),
        },
      };

      cleanedAccounts.push({
        id: rawAcc.id,
        label: typeof rawAcc.label === 'string' && rawAcc.label ? rawAcc.label : baseFallback.label,
        badge: typeof rawAcc.badge === 'string' && rawAcc.badge ? rawAcc.badge : baseFallback.badge,
        isDemo: baseFallback.isDemo,
        email: typeof rawAcc.email === 'string' ? rawAcc.email : baseFallback.email,
        username: typeof rawAcc.username === 'string' ? rawAcc.username : baseFallback.username,
        passwordHash: typeof rawAcc.passwordHash === 'string' ? rawAcc.passwordHash : baseFallback.passwordHash,
        demoState: typeof rawAcc.demoState === 'string' ? rawAcc.demoState : baseFallback.demoState,
        demoDistrict: typeof rawAcc.demoDistrict === 'string' ? rawAcc.demoDistrict : baseFallback.demoDistrict,
        demoServiceLabel:
          typeof rawAcc.demoServiceLabel === 'string' ? rawAcc.demoServiceLabel : baseFallback.demoServiceLabel,
        description:
          typeof rawAcc.description === 'string' && rawAcc.description
            ? rawAcc.description
            : baseFallback.description,
        workspace: sanitizeWorkspace(rawAcc.workspace, baseFallback.workspace),
      });
    }

    if (cleanedAccounts.length === 0) return createInitialStore();
    const activeAccountId =
      typeof parsed.activeAccountId === 'string' && cleanedAccounts.some((a) => a.id === parsed.activeAccountId)
        ? parsed.activeAccountId
        : cleanedAccounts[0].id;

    return {
      schemaVersion: SCHEMA_VERSION,
      isLoggedIn: typeof parsed.isLoggedIn === 'boolean' ? parsed.isLoggedIn : false,
      activeAccountId,
      accounts: cleanedAccounts,
    };
  } catch {
    return createInitialStore();
  }
}

function parseHashState(): { page: RoutePage; invalidRoute: string | null } {
  const rawHash = window.location.hash.replace(/^#\/?|\/+$/g, '').trim();
  if (!rawHash) {
    return { page: 'home', invalidRoute: null };
  }
  if (rawHash === 'ai-advisor') {
    return { page: 'ai-assistant', invalidRoute: null };
  }
  if (VALID_PAGES.includes(rawHash as RoutePage)) {
    return { page: rawHash as RoutePage, invalidRoute: null };
  }
  return { page: 'home', invalidRoute: rawHash };
}

export function SevaPathProvider({ children }: { children: React.ReactNode }) {
  const [store, setStore] = useState<PersistedMultiAccountStore>(() => loadStore());
  const initialHashState = useMemo(() => {
    const hasExplicitHash = window.location.hash.replace(/^#\/?|\/+$/g, '').trim().length > 0;
    const parsed = parseHashState();
    if (!hasExplicitHash && !store.isLoggedIn) {
      return { page: 'auth' as RoutePage, invalidRoute: null };
    }
    return parsed;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [page, setPage] = useState<RoutePage>(initialHashState.page);
  const [invalidRouteAttempt, setInvalidRouteAttempt] = useState<string | null>(initialHashState.invalidRoute);
  const [pendingServiceRoute, setPendingServiceRoute] = useState<ServiceId | null>(null);
  // Strictly in-memory ONLY: never persisted to localStorage
  const [temporaryUploads, setTemporaryUploads] = useState<Record<string, TemporaryUploadPreview>>({});
  const [mistakeCheckRunCount, setMistakeCheckRunCount] = useState(1);

  useEffect(() => {
    try {
      // Ensure zero temporary file metadata or sensitive fields are serialized
      const serializableStore: PersistedMultiAccountStore = {
        schemaVersion: SCHEMA_VERSION,
        isLoggedIn: store.isLoggedIn,
        activeAccountId: store.activeAccountId,
        accounts: store.accounts.map((acc) => ({
          ...acc,
          workspace: {
            ...acc.workspace,
            documents: acc.workspace.documents.map((doc) => ({
              ...doc,
              sampleDetails: sanitizeSampleMetadataForStorage(doc.sampleDetails),
            })),
          },
        })),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(serializableStore));
    } catch {
      // Ignore quota errors
    }
  }, [store]);

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseHashState();
      setPage(next.page);
      setInvalidRouteAttempt(next.invalidRoute);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const activeAccount = useMemo(
    () => store.accounts.find((a) => a.id === store.activeAccountId) || store.accounts[0],
    [store.accounts, store.activeAccountId]
  );

  const workspace = activeAccount.workspace;

  const updateActiveWorkspace = useCallback(
    (updater: (prev: CitizenAccountWorkspace, prevAccount: CitizenAccount) => { workspace: CitizenAccountWorkspace; label?: string }) => {
      setStore((prev) => ({
        ...prev,
        accounts: prev.accounts.map((acc) => {
          if (acc.id !== prev.activeAccountId) return acc;
          const res = updater(acc.workspace, acc);
          return {
            ...acc,
            label: res.label ?? acc.label,
            workspace: res.workspace,
          };
        }),
      }));
    },
    []
  );

  const clearInvalidRoute = useCallback(() => {
    setInvalidRouteAttempt(null);
  }, []);

  const navigate = useCallback((target: RoutePage) => {
    const trimmed = String(target).trim();
    const rawTarget = trimmed === 'ai-advisor' ? 'ai-assistant' : trimmed;
    if (!VALID_PAGES.includes(rawTarget as RoutePage)) {
      console.error(`[SevaPath Navigation Error] Invalid route target: "${rawTarget}"`);
      setInvalidRouteAttempt(rawTarget || '(empty)');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    const validTarget = rawTarget as RoutePage;
    setInvalidRouteAttempt(null);
    if (validTarget === 'explore' || validTarget === 'service' || validTarget === 'home' || validTarget === 'profile') {
      setPendingServiceRoute(null);
    }
    window.location.hash = `#/${validTarget}`;
    setPage(validTarget);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const switchAccount = useCallback((accountId: string) => {
    setTemporaryUploads({});
    setPendingServiceRoute(null);
    setInvalidRouteAttempt(null);
    setStore((prev) => {
      if (!prev.accounts.some((a) => a.id === accountId)) return prev;
      return {
        ...prev,
        isLoggedIn: true,
        activeAccountId: accountId,
      };
    });
  }, []);

  const loginAccount = useCallback(
    (accountId: string, options?: { keepCurrentPage?: boolean }) => {
      switchAccount(accountId);
      if (!options?.keepCurrentPage) {
        navigate('my-applications');
      }
    },
    [navigate, switchAccount]
  );

  const loginWithCredentials = useCallback(
    (identifier: string, password: string): { ok: boolean; error?: string } => {
      if (!identifier.trim()) {
        return { ok: false, error: 'Please enter your email address or username.' };
      }
      if (!password) {
        return { ok: false, error: 'Please enter your password.' };
      }
      const matched = findAccountByIdentifier(store.accounts, identifier);
      if (!matched) {
        return {
          ok: false,
          error: 'No local citizen account found with that email or username. You can register or choose a Demo Account.',
        };
      }
      if (!verifyLocalPrototypePassword(password, matched.passwordHash)) {
        return { ok: false, error: 'Incorrect password for this local citizen account.' };
      }
      setTemporaryUploads({});
      setPendingServiceRoute(null);
      setInvalidRouteAttempt(null);
      setStore((prev) => ({
        ...prev,
        isLoggedIn: true,
        activeAccountId: matched.id,
      }));
      navigate('my-applications');
      return { ok: true };
    },
    [navigate, store.accounts]
  );

  const registerAccount = useCallback(
    (params: { fullName: string; email: string; password: string }): { ok: boolean; error?: string } => {
      const validation = validateRegistrationInput({
        fullName: params.fullName,
        email: params.email,
        password: params.password,
        confirmPassword: params.password,
        existingAccounts: store.accounts,
      });
      if (!validation.valid) {
        return { ok: false, error: validation.error };
      }
      const id = `citizen-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const cleanName = params.fullName.trim();
      const cleanEmail = normalizeIdentifier(params.email);
      const newProfile = createEmptyCitizenProfile();
      newProfile.fullName = cleanName;
      newProfile.updatedAt = getTodayIsoDate();
      const defaultSvc: ServiceId = 'income';
      const defaultAns = getDefaultAnswers(defaultSvc);
      const newDocs = createDocumentVaultTemplate();
      const newAccount: CitizenAccount = {
        id,
        label: cleanName,
        badge: 'Registered Citizen (Local)',
        isDemo: false,
        email: cleanEmail,
        username: cleanEmail.split('@')[0],
        passwordHash: hashLocalPrototypePassword(params.password),
        description: `Local citizen workspace for ${cleanEmail}`,
        workspace: {
          selectedState: newProfile.state,
          selectedDistrict: newProfile.district,
          selectedService: defaultSvc,
          serviceExplicitlySelected: false,
          activeAppId: createUniqueAppId(),
          questionIndex: 0,
          answers: defaultAns,
          conditionalAnswers: getDefaultConditionalAnswers(defaultSvc, defaultAns),
          checklist: buildPersonalizedChecklist(
            defaultSvc,
            newProfile.state,
            newProfile.district,
            defaultAns,
            {},
            newDocs
          ),
          checklistOverrides: {},
          completedRoadmapSteps: [],
          savedApps: [],
          profile: newProfile,
          documents: newDocs,
        },
      };
      setTemporaryUploads({});
      setPendingServiceRoute(null);
      setInvalidRouteAttempt(null);
      setStore((prev) => ({
        ...prev,
        isLoggedIn: true,
        activeAccountId: id,
        accounts: [...prev.accounts, newAccount],
      }));
      navigate('my-applications');
      return { ok: true };
    },
    [navigate, store.accounts]
  );

  const logout = useCallback(() => {
    setTemporaryUploads({});
    setPendingServiceRoute(null);
    setInvalidRouteAttempt(null);
    setStore((prev) => ({
      ...prev,
      isLoggedIn: false,
    }));
    navigate('auth');
  }, [navigate]);

  const createNewAccount = useCallback(
    (fullName?: string) => {
      const id = `citizen-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const cleanName = fullName?.trim() || '';
      const newProfile = createEmptyCitizenProfile();
      newProfile.fullName = cleanName;
      newProfile.updatedAt = getTodayIsoDate();
      const defaultSvc: ServiceId = 'income';
      const defaultAns = getDefaultAnswers(defaultSvc);
      const newDocs = createDocumentVaultTemplate();
      const newAccount: CitizenAccount = {
        id,
        label: cleanName || 'New Citizen',
        badge: 'Custom Account',
        isDemo: false,
        description: 'New citizen workspace — complete My Profile and select your service.',
        workspace: {
          selectedState: newProfile.state,
          selectedDistrict: newProfile.district,
          selectedService: defaultSvc,
          serviceExplicitlySelected: false,
          activeAppId: createUniqueAppId(),
          questionIndex: 0,
          answers: defaultAns,
          conditionalAnswers: getDefaultConditionalAnswers(defaultSvc, defaultAns),
          checklist: buildPersonalizedChecklist(defaultSvc, newProfile.state, newProfile.district, defaultAns, {}, newDocs),
          checklistOverrides: {},
          completedRoadmapSteps: [],
          savedApps: [],
          profile: newProfile,
          documents: newDocs,
        },
      };
      setTemporaryUploads({});
      setStore((prev) => ({
        ...prev,
        isLoggedIn: true,
        activeAccountId: id,
        accounts: [...prev.accounts, newAccount],
      }));
      navigate('my-applications');
    },
    [navigate]
  );

  const updateProfile = useCallback(
    (patch: Partial<CitizenProfile>) => {
      updateActiveWorkspace((prev, acc) => {
        const nextState = patch.state ?? prev.profile.state;
        const nextDistrict =
          patch.state !== undefined && patch.state !== prev.profile.state
            ? sanitizeDistrictForState(nextState, patch.district ?? prev.profile.district)
            : sanitizeDistrictForState(nextState, patch.district ?? prev.profile.district);

        const nextProfile: CitizenProfile = {
          ...prev.profile,
          ...patch,
          state: nextState,
          district: nextDistrict,
          updatedAt: getTodayIsoDate(),
        };

        const shouldSyncLocation = patch.state !== undefined || patch.district !== undefined;
        const resolvedSelectedState = shouldSyncLocation ? nextState : prev.selectedState;
        const resolvedSelectedDistrict = shouldSyncLocation ? nextDistrict : prev.selectedDistrict;
        const nextChecklist = shouldSyncLocation
          ? rebuildChecklistWithOverrides(
              prev.selectedService,
              resolvedSelectedState,
              resolvedSelectedDistrict,
              prev.answers,
              prev.conditionalAnswers,
              prev.documents,
              prev.checklistOverrides
            )
          : prev.checklist;
        const nextLabel =
          !acc.isDemo && nextProfile.fullName.trim().length > 0
            ? nextProfile.fullName.trim()
            : acc.label;

        return {
          label: nextLabel,
          workspace: {
            ...prev,
            selectedState: resolvedSelectedState,
            selectedDistrict: resolvedSelectedDistrict,
            checklist: nextChecklist,
            profile: nextProfile,
          },
        };
      });
    },
    [updateActiveWorkspace]
  );

  const updateDocumentStatus = useCallback(
    (docId: string, status: DocumentStatus, extra?: { expiryDate?: string; notes?: string }) => {
      updateActiveWorkspace((prev) => {
        const nextDocuments = prev.documents.map((doc) =>
          doc.id === docId
            ? {
                ...doc,
                status,
                expiryDate: extra && 'expiryDate' in extra ? extra.expiryDate : doc.expiryDate,
                notes: extra && 'notes' in extra ? extra.notes : doc.notes,
              }
            : doc
        );

        const nextAnswers = { ...prev.answers };
        const nextOverrides = { ...prev.checklistOverrides };
        const hasValidDoc = (ids: string[]) =>
          nextDocuments.some((d) => ids.includes(d.id) && d.status === 'Available' && (!d.expiryDate || d.expiryDate >= getTodayIsoDate()));

        if (docId === 'doc-income-affidavit') {
          nextAnswers.income_affidavit = hasValidDoc(['doc-income-affidavit']) ? 'available' : 'not_available';
          delete nextOverrides['inc-affidavit'];
        } else if (['doc-ration-card', 'doc-aadhaar', 'doc-utility-bill', 'doc-domicile', 'doc-rent-agreement'].includes(docId)) {
          const resAvail = hasValidDoc(['doc-ration-card', 'doc-aadhaar', 'doc-utility-bill', 'doc-domicile', 'doc-rent-agreement']);
          nextAnswers.residence_proof = resAvail ? 'available' : 'not_available';
          delete nextOverrides['inc-residence'];
          delete nextOverrides['cst-residence'];
        } else if (['doc-community-record', 'doc-family-caste-cert'].includes(docId)) {
          const supAvail = hasValidDoc(['doc-community-record', 'doc-family-caste-cert']);
          nextAnswers.supporting_evidence = supAvail ? 'available' : 'not_available';
          delete nextOverrides['cst-supporting'];
        }

        if (docId === 'doc-aadhaar' || docId === 'doc-voter-id' || docId === 'doc-existing-passport' || docId === 'doc-existing-dl') {
          const panIdAvail = hasValidDoc(['doc-aadhaar', 'doc-voter-id', 'doc-existing-passport', 'doc-existing-dl']);
          if (prev.selectedService === 'pan') {
            nextAnswers.aadhaar_available =
              prev.answers.pan_type === 'instant_epan'
                ? hasValidDoc(['doc-aadhaar'])
                  ? 'available'
                  : 'not_available'
                : panIdAvail
                  ? 'available'
                  : 'not_available';
            delete nextOverrides['pan-aadhaar'];
          }
          delete nextOverrides['inc-identity'];
          delete nextOverrides['cst-identity'];
        }

        if (['doc-birth-cert', 'doc-class10-cert', 'doc-aadhaar', 'doc-existing-passport'].includes(docId)) {
          const dobAvail = hasValidDoc(['doc-birth-cert', 'doc-class10-cert', 'doc-aadhaar', 'doc-existing-passport']);
          if (prev.selectedService === 'pan') {
            nextAnswers.dob_proof = dobAvail ? 'available' : 'not_available';
            delete nextOverrides['pan-dob'];
          }
          if (prev.selectedService === 'passport') {
            const addrAvail = hasValidDoc(['doc-aadhaar', 'doc-utility-bill', 'doc-voter-id', 'doc-ration-card', 'doc-rent-agreement']);
            nextAnswers.docs_ready = dobAvail && addrAvail ? 'available' : 'not_available';
            delete nextOverrides['psp-address'];
            delete nextOverrides['psp-dob'];
          }
        }

        const nextChecklist = rebuildChecklistWithOverrides(
          prev.selectedService,
          prev.selectedState,
          prev.selectedDistrict,
          nextAnswers,
          prev.conditionalAnswers,
          nextDocuments,
          nextOverrides
        );

        const nextSavedApps = prev.savedApps.map((app) =>
          app.id === prev.activeAppId
            ? {
                ...app,
                answers: nextAnswers,
                checklist: nextChecklist,
                updatedAt: getTodayIsoDate(),
              }
            : app
        );

        return {
          workspace: {
            ...prev,
            answers: nextAnswers,
            checklistOverrides: nextOverrides,
            checklist: nextChecklist,
            documents: nextDocuments,
            savedApps: nextSavedApps,
          },
        };
      });
    },
    [updateActiveWorkspace]
  );

  const updateDocumentSampleDetails = useCallback(
    (docId: string, details: DocumentSampleMetadata | undefined) => {
      updateActiveWorkspace((prev) => ({
        workspace: {
          ...prev,
          documents: prev.documents.map((doc) =>
            doc.id === docId
              ? {
                  ...doc,
                  sampleDetails: sanitizeSampleMetadataForStorage(details),
                }
              : doc
          ),
        },
      }));
    },
    [updateActiveWorkspace]
  );

  const setTemporaryUpload = useCallback((docId: string, preview: TemporaryUploadPreview | null) => {
    setTemporaryUploads((prev) => {
      if (!preview) {
        const next = { ...prev };
        delete next[docId];
        return next;
      }
      return {
        ...prev,
        [docId]: preview,
      };
    });
  }, []);

  const setSelectedState = useCallback(
    (stateName: string) => {
      updateActiveWorkspace((prev) => {
        const nextDistrict = sanitizeDistrictForState(stateName, prev.selectedDistrict);
        const nextChecklist = rebuildChecklistWithOverrides(
          prev.selectedService,
          stateName,
          nextDistrict,
          prev.answers,
          prev.conditionalAnswers,
          prev.documents,
          prev.checklistOverrides
        );
        return {
          workspace: {
            ...prev,
            selectedState: stateName,
            selectedDistrict: nextDistrict,
            checklist: nextChecklist,
          },
        };
      });
    },
    [updateActiveWorkspace]
  );

  const setSelectedDistrict = useCallback(
    (districtName: string) => {
      updateActiveWorkspace((prev) => {
        const nextDistrict = sanitizeDistrictForState(prev.selectedState, districtName);
        const nextChecklist = rebuildChecklistWithOverrides(
          prev.selectedService,
          prev.selectedState,
          nextDistrict,
          prev.answers,
          prev.conditionalAnswers,
          prev.documents,
          prev.checklistOverrides
        );
        return {
          workspace: {
            ...prev,
            selectedDistrict: nextDistrict,
            checklist: nextChecklist,
          },
        };
      });
    },
    [updateActiveWorkspace]
  );

  const selectService = useCallback(
    (serviceId: ServiceId, forceNewApplication = false) => {
      updateActiveWorkspace((prev) => {
        const defaultAnswers = getDefaultAnswers(serviceId);
        const { derivedAnswers } = deriveAnswersFromProfileAndVault(
          serviceId,
          prev.profile,
          prev.documents
        );
        const mergedAnswers = { ...defaultAnswers, ...derivedAnswers };
        const defaultConds = getDefaultConditionalAnswers(serviceId, mergedAnswers);
        const pointsToSavedApp = Boolean(prev.activeAppId && prev.savedApps.some((a) => a.id === prev.activeAppId));
        const nextAppId =
          forceNewApplication || !prev.activeAppId || pointsToSavedApp ? createUniqueAppId() : prev.activeAppId;

        return {
          workspace: {
            ...prev,
            activeAppId: nextAppId,
            selectedService: serviceId,
            serviceExplicitlySelected: true,
            questionIndex: 0,
            answers: mergedAnswers,
            conditionalAnswers: defaultConds,
            checklistOverrides: {},
            completedRoadmapSteps: [],
            checklist: buildPersonalizedChecklist(
              serviceId,
              prev.selectedState,
              prev.selectedDistrict,
              mergedAnswers,
              defaultConds,
              prev.documents
            ),
          },
        };
      });
    },
    [updateActiveWorkspace]
  );

  const startServiceFromCatalog = useCallback(
    (serviceId: ServiceId, target: 'service' | 'questionnaire' = 'service') => {
      selectService(serviceId, true);
      navigate(target);
    },
    [navigate, selectService]
  );

  const setQuestionIndex = useCallback(
    (idx: number) => {
      updateActiveWorkspace((prev) => {
        const maxIdx = SERVICES[prev.selectedService].questions.length - 1;
        return {
          workspace: {
            ...prev,
            questionIndex: Math.min(Math.max(0, idx), maxIdx),
          },
        };
      });
    },
    [updateActiveWorkspace]
  );

  const setAnswer = useCallback(
    (questionId: string, optionId: string) => {
      updateActiveWorkspace((prev) => {
        const nextAnswers = { ...prev.answers, [questionId]: optionId };
        const svc = SERVICES[prev.selectedService];
        const q = svc.questions.find((item) => item.id === questionId);
        const selectedOpt = q?.options.find((opt) => opt.id === optionId);
        const nextConds = { ...prev.conditionalAnswers };
        if (selectedOpt?.conditional && !nextConds[selectedOpt.conditional.id]) {
          nextConds[selectedOpt.conditional.id] = selectedOpt.conditional.options[0].id;
        }

        const nextOverrides = { ...prev.checklistOverrides };
        if (questionId === 'residence_proof') {
          delete nextOverrides['inc-residence'];
          delete nextOverrides['cst-residence'];
        } else if (questionId === 'income_affidavit') {
          delete nextOverrides['inc-affidavit'];
        } else if (questionId === 'supporting_evidence') {
          delete nextOverrides['cst-supporting'];
        } else if (questionId === 'aadhaar_available') {
          delete nextOverrides['pan-aadhaar'];
        } else if (questionId === 'dob_proof') {
          delete nextOverrides['pan-dob'];
        } else if (questionId === 'kyc_docs') {
          delete nextOverrides['dl-age-addr'];
        } else if (questionId === 'docs_ready') {
          delete nextOverrides['psp-address'];
          delete nextOverrides['psp-dob'];
        }

        const nextChecklist = rebuildChecklistWithOverrides(
          prev.selectedService,
          prev.selectedState,
          prev.selectedDistrict,
          nextAnswers,
          nextConds,
          prev.documents,
          nextOverrides
        );

        const nextSavedApps = prev.savedApps.map((app) =>
          app.id === prev.activeAppId
            ? {
                ...app,
                answers: nextAnswers,
                conditionalAnswers: nextConds,
                checklist: nextChecklist,
                updatedAt: getTodayIsoDate(),
              }
            : app
        );

        return {
          workspace: {
            ...prev,
            answers: nextAnswers,
            conditionalAnswers: nextConds,
            checklistOverrides: nextOverrides,
            checklist: nextChecklist,
            savedApps: nextSavedApps,
          },
        };
      });
    },
    [updateActiveWorkspace]
  );

  const setConditionalAnswer = useCallback(
    (conditionalId: string, optionId: string) => {
      updateActiveWorkspace((prev) => {
        const nextOverrides = { ...prev.checklistOverrides };
        if (conditionalId === 'obc_income') delete nextOverrides['cst-obc-income'];
        if (conditionalId === 'll_status') delete nextOverrides['dl-valid-ll'];
        if (conditionalId === 'prev_passport') delete nextOverrides['psp-old-booklet'];
        if (conditionalId === 'tatkaal_ready') delete nextOverrides['psp-tatkaal-docs'];

        const nextConds = {
          ...prev.conditionalAnswers,
          [conditionalId]: optionId,
        };
        const nextChecklist = rebuildChecklistWithOverrides(
          prev.selectedService,
          prev.selectedState,
          prev.selectedDistrict,
          prev.answers,
          nextConds,
          prev.documents,
          nextOverrides
        );

        const nextSavedApps = prev.savedApps.map((app) =>
          app.id === prev.activeAppId
            ? {
                ...app,
                conditionalAnswers: nextConds,
                checklist: nextChecklist,
                updatedAt: getTodayIsoDate(),
              }
            : app
        );

        return {
          workspace: {
            ...prev,
            conditionalAnswers: nextConds,
            checklistOverrides: nextOverrides,
            checklist: nextChecklist,
            savedApps: nextSavedApps,
          },
        };
      });
    },
    [updateActiveWorkspace]
  );

  const toggleChecklistItem = useCallback(
    (itemId: string) => {
      updateActiveWorkspace((prev) => {
        let toggledDone = false;
        const nextChecklist = prev.checklist.map((item) => {
          if (item.id === itemId) {
            toggledDone = !item.done;
            return { ...item, done: toggledDone };
          }
          return item;
        });
        const nextOverrides = { ...prev.checklistOverrides, [itemId]: toggledDone };
        const nextSavedApps = prev.savedApps.map((app) =>
          app.id === prev.activeAppId
            ? { ...app, checklist: nextChecklist, updatedAt: getTodayIsoDate() }
            : app
        );
        return {
          workspace: {
            ...prev,
            checklist: nextChecklist,
            checklistOverrides: nextOverrides,
            savedApps: nextSavedApps,
          },
        };
      });
    },
    [updateActiveWorkspace]
  );

  const toggleRoadmapStep = useCallback(
    (stepNumber: number) => {
      updateActiveWorkspace((prev) => {
        const exists = prev.completedRoadmapSteps.includes(stepNumber);
        const nextSteps = exists
          ? prev.completedRoadmapSteps.filter((n) => n !== stepNumber)
          : [...prev.completedRoadmapSteps, stepNumber];
        const nextSavedApps = prev.savedApps.map((app) =>
          app.id === prev.activeAppId
            ? { ...app, completedRoadmapSteps: nextSteps, updatedAt: getTodayIsoDate() }
            : app
        );
        return {
          workspace: {
            ...prev,
            completedRoadmapSteps: nextSteps,
            savedApps: nextSavedApps,
          },
        };
      });
    },
    [updateActiveWorkspace]
  );

  const saveDraftAndGoDashboard = useCallback(() => {
    updateActiveWorkspace((prev) => {
      const existing = prev.activeAppId
        ? prev.savedApps.find((a) => a.id === prev.activeAppId)
        : undefined;
      const appId = existing?.id || prev.activeAppId || createUniqueAppId();
      const refCode =
        existing?.refCode ||
        generateUniqueRefCode(prev.selectedState, prev.selectedDistrict, prev.selectedService, prev.savedApps, appId);
      const today = getTodayIsoDate();
      const nextChecklist = rebuildChecklistWithOverrides(
        prev.selectedService,
        prev.selectedState,
        prev.selectedDistrict,
        prev.answers,
        prev.conditionalAnswers,
        prev.documents,
        prev.checklistOverrides
      );
      const newEntry: SavedApplication = {
        id: appId,
        refCode,
        serviceId: prev.selectedService,
        stateName: prev.selectedState,
        districtName: prev.selectedDistrict,
        status: 'draft',
        currentQuestionIndex: prev.questionIndex,
        answers: prev.answers,
        conditionalAnswers: prev.conditionalAnswers,
        checklist: nextChecklist,
        completedRoadmapSteps: prev.completedRoadmapSteps,
        createdAt: existing?.createdAt || today,
        updatedAt: today,
      };
      const updatedApps = existing
        ? prev.savedApps.map((a) => (a.id === existing.id ? newEntry : a))
        : [newEntry, ...prev.savedApps];
      return {
        workspace: {
          ...prev,
          activeAppId: appId,
          checklist: nextChecklist,
          savedApps: updatedApps,
        },
      };
    });
    navigate('my-applications');
  }, [navigate, updateActiveWorkspace]);

  const generatePersonalizedPath = useCallback(() => {
    updateActiveWorkspace((prev) => {
      const nextChecklist = rebuildChecklistWithOverrides(
        prev.selectedService,
        prev.selectedState,
        prev.selectedDistrict,
        prev.answers,
        prev.conditionalAnswers,
        prev.documents,
        prev.checklistOverrides
      );

      const existing = prev.activeAppId
        ? prev.savedApps.find((a) => a.id === prev.activeAppId)
        : undefined;
      const appId = existing?.id || prev.activeAppId || createUniqueAppId();
      const refCode =
        existing?.refCode ||
        generateUniqueRefCode(prev.selectedState, prev.selectedDistrict, prev.selectedService, prev.savedApps, appId);
      const today = getTodayIsoDate();
      const readyEntry: SavedApplication = {
        id: appId,
        refCode,
        serviceId: prev.selectedService,
        stateName: prev.selectedState,
        districtName: prev.selectedDistrict,
        status: 'ready',
        currentQuestionIndex: SERVICES[prev.selectedService].questions.length - 1,
        answers: prev.answers,
        conditionalAnswers: prev.conditionalAnswers,
        checklist: nextChecklist,
        completedRoadmapSteps: prev.completedRoadmapSteps,
        createdAt: existing?.createdAt || today,
        updatedAt: today,
      };
      const updatedApps = existing
        ? prev.savedApps.map((a) => (a.id === existing.id ? readyEntry : a))
        : [readyEntry, ...prev.savedApps];
      return {
        workspace: {
          ...prev,
          activeAppId: appId,
          checklist: nextChecklist,
          savedApps: updatedApps,
        },
      };
    });
    navigate('results');
  }, [navigate, updateActiveWorkspace]);

  const saveRoadmapAndGoDashboard = useCallback(() => {
    updateActiveWorkspace((prev) => {
      const existing = prev.activeAppId
        ? prev.savedApps.find((a) => a.id === prev.activeAppId)
        : undefined;
      const appId = existing?.id || prev.activeAppId || createUniqueAppId();
      const refCode =
        existing?.refCode ||
        generateUniqueRefCode(prev.selectedState, prev.selectedDistrict, prev.selectedService, prev.savedApps, appId);
      const today = getTodayIsoDate();
      const nextChecklist = rebuildChecklistWithOverrides(
        prev.selectedService,
        prev.selectedState,
        prev.selectedDistrict,
        prev.answers,
        prev.conditionalAnswers,
        prev.documents,
        prev.checklistOverrides
      );
      const entry: SavedApplication = {
        id: appId,
        refCode,
        serviceId: prev.selectedService,
        stateName: prev.selectedState,
        districtName: prev.selectedDistrict,
        status: 'ready',
        currentQuestionIndex: SERVICES[prev.selectedService].questions.length - 1,
        answers: prev.answers,
        conditionalAnswers: prev.conditionalAnswers,
        checklist: nextChecklist,
        completedRoadmapSteps: prev.completedRoadmapSteps,
        createdAt: existing?.createdAt || today,
        updatedAt: today,
      };
      const updatedApps = existing
        ? prev.savedApps.map((a) => (a.id === existing.id ? entry : a))
        : [entry, ...prev.savedApps];
      return {
        workspace: {
          ...prev,
          activeAppId: appId,
          checklist: nextChecklist,
          savedApps: updatedApps,
        },
      };
    });
    navigate('my-applications');
  }, [navigate, updateActiveWorkspace]);

  const resumeApplication = useCallback(
    (appId: string, targetPage?: RoutePage) => {
      const found = workspace.savedApps.find((a) => a.id === appId);
      if (!found) return;
      updateActiveWorkspace((prev) => {
        const overrides: Record<string, boolean> = {};
        const baseline = buildPersonalizedChecklist(
          found.serviceId,
          found.stateName,
          found.districtName,
          found.answers,
          found.conditionalAnswers,
          prev.documents
        );
        const baselineMap = new Map(baseline.map((b) => [b.id, b.done]));
        found.checklist.forEach((c) => {
          const baseDone = baselineMap.get(c.id);
          if (baseDone !== undefined && baseDone !== c.done) {
            overrides[c.id] = c.done;
          }
        });
        const syncedChecklist = rebuildChecklistWithOverrides(
          found.serviceId,
          found.stateName,
          found.districtName,
          found.answers,
          found.conditionalAnswers,
          prev.documents,
          overrides
        );

        return {
          workspace: {
            ...prev,
            activeAppId: found.id,
            selectedState: found.stateName,
            selectedDistrict: found.districtName,
            selectedService: found.serviceId,
            serviceExplicitlySelected: true,
            questionIndex: found.currentQuestionIndex,
            answers: found.answers,
            conditionalAnswers: found.conditionalAnswers,
            checklist: syncedChecklist,
            checklistOverrides: overrides,
            completedRoadmapSteps: found.completedRoadmapSteps || [],
          },
        };
      });
      if (targetPage) {
        navigate(targetPage);
      } else {
        navigate(found.status === 'ready' ? 'results' : 'questionnaire');
      }
    },
    [navigate, updateActiveWorkspace, workspace.savedApps]
  );

  const checkPathAgain = useCallback(
    (appId?: string) => {
      updateActiveWorkspace((prev) => {
        const targetId = appId || prev.activeAppId;
        const found = targetId ? prev.savedApps.find((a) => a.id === targetId) : undefined;
        const serviceId = found ? found.serviceId : prev.selectedService;
        const stateName = found ? found.stateName : prev.selectedState;
        const districtName = found ? found.districtName : prev.selectedDistrict;
        const answers = found ? found.answers : prev.answers;
        const conditionalAnswers = found ? found.conditionalAnswers : prev.conditionalAnswers;
        const overrides = found ? {} : prev.checklistOverrides;
        if (found) {
          const baseline = buildPersonalizedChecklist(
            serviceId,
            stateName,
            districtName,
            answers,
            conditionalAnswers,
            prev.documents
          );
          const baselineMap = new Map(baseline.map((b) => [b.id, b.done]));
          found.checklist.forEach((c) => {
            const baseDone = baselineMap.get(c.id);
            if (baseDone !== undefined && baseDone !== c.done) {
              overrides[c.id] = c.done;
            }
          });
        }
        const syncedChecklist = rebuildChecklistWithOverrides(
          serviceId,
          stateName,
          districtName,
          answers,
          conditionalAnswers,
          prev.documents,
          overrides
        );
        const today = getTodayIsoDate();
        const updatedApps = found
          ? prev.savedApps.map((a) =>
              a.id === found.id ? { ...a, checklist: syncedChecklist, updatedAt: today } : a
            )
          : prev.savedApps;

        return {
          workspace: {
            ...prev,
            activeAppId: found?.id || prev.activeAppId,
            selectedState: stateName,
            selectedDistrict: districtName,
            selectedService: serviceId,
            serviceExplicitlySelected: true,
            questionIndex: found ? found.currentQuestionIndex : prev.questionIndex,
            answers,
            conditionalAnswers,
            checklist: syncedChecklist,
            checklistOverrides: overrides,
            completedRoadmapSteps: found ? found.completedRoadmapSteps || [] : prev.completedRoadmapSteps,
            savedApps: updatedApps,
          },
        };
      });
      setPendingServiceRoute(null);
      setMistakeCheckRunCount((c) => c + 1);
      navigate('mistake-finder');
    },
    [navigate, updateActiveWorkspace]
  );

  const startNewApplication = useCallback(
    (presetServiceId?: ServiceId) => {
      const newAppId = createUniqueAppId();
      if (!presetServiceId) {
        setPendingServiceRoute(null);
        updateActiveWorkspace((prev) => {
          const defaultAnswers = getDefaultAnswers(prev.selectedService);
          const defaultConds = getDefaultConditionalAnswers(prev.selectedService, defaultAnswers);
          return {
            workspace: {
              ...prev,
              activeAppId: newAppId,
              serviceExplicitlySelected: false,
              questionIndex: 0,
              answers: defaultAnswers,
              conditionalAnswers: defaultConds,
              checklistOverrides: {},
              completedRoadmapSteps: [],
              checklist: buildPersonalizedChecklist(
                prev.selectedService,
                prev.selectedState,
                prev.selectedDistrict,
                defaultAnswers,
                defaultConds,
                prev.documents
              ),
            },
          };
        });
        navigate('state');
        return;
      }

      updateActiveWorkspace((prev) => {
        const defaultAnswers = getDefaultAnswers(presetServiceId);
        const { derivedAnswers } = deriveAnswersFromProfileAndVault(
          presetServiceId,
          prev.profile,
          prev.documents
        );
        const mergedAnswers = { ...defaultAnswers, ...derivedAnswers };
        const defaultConds = getDefaultConditionalAnswers(presetServiceId, mergedAnswers);
        return {
          workspace: {
            ...prev,
            activeAppId: newAppId,
            selectedService: presetServiceId,
            serviceExplicitlySelected: true,
            questionIndex: 0,
            answers: mergedAnswers,
            conditionalAnswers: defaultConds,
            checklistOverrides: {},
            completedRoadmapSteps: [],
            checklist: buildPersonalizedChecklist(
              presetServiceId,
              prev.selectedState,
              prev.selectedDistrict,
              mergedAnswers,
              defaultConds,
              prev.documents
            ),
          },
        };
      });
      navigate('state');
      setPendingServiceRoute(presetServiceId);
    },
    [navigate, updateActiveWorkspace]
  );

  const deleteSavedApplication = useCallback(
    (appId: string) => {
      updateActiveWorkspace((prev) => ({
        workspace: {
          ...prev,
          activeAppId: prev.activeAppId === appId ? '' : prev.activeAppId,
          savedApps: prev.savedApps.filter((a) => a.id !== appId),
        },
      }));
    },
    [updateActiveWorkspace]
  );

  const profileCompleteness = useMemo(
    () => evaluateProfileCompleteness(workspace.profile),
    [workspace.profile]
  );

  const mistakeFinderReport = useMemo(
    () =>
      runEarlyMistakeFinder({
        profile: workspace.profile,
        documents: workspace.documents,
        serviceId: workspace.selectedService,
        stateName: workspace.selectedState,
        districtName: workspace.selectedDistrict,
        answers: workspace.answers,
        conditionalAnswers: workspace.conditionalAnswers,
      }),
    [
      workspace.profile,
      workspace.documents,
      workspace.selectedService,
      workspace.selectedState,
      workspace.selectedDistrict,
      workspace.answers,
      workspace.conditionalAnswers,
      mistakeCheckRunCount,
    ]
  );

  const rerunMistakeFinder = useCallback(() => {
    setMistakeCheckRunCount((c) => c + 1);
  }, []);

  const activeSavedApp = workspace.activeAppId
    ? workspace.savedApps.find((a) => a.id === workspace.activeAppId)
    : undefined;
  const activeRefCode =
    activeSavedApp?.refCode ||
    generateUniqueRefCode(
      workspace.selectedState,
      workspace.selectedDistrict,
      workspace.selectedService,
      workspace.savedApps,
      workspace.activeAppId
    );

  return (
    <SevaPathContext.Provider
      value={{
        page,
        invalidRouteAttempt,
        clearInvalidRoute,
        navigate,
        pendingServiceRoute,
        isLoggedIn: store.isLoggedIn,
        accounts: store.accounts,
        activeAccount,
        activeAccountId: store.activeAccountId,
        loginAccount,
        loginWithCredentials,
        registerAccount,
        logout,
        switchAccount,
        createNewAccount,
        profile: workspace.profile,
        profileCompleteness,
        updateProfile,
        documents: workspace.documents,
        updateDocumentStatus,
        updateDocumentSampleDetails,
        temporaryUploads,
        setTemporaryUpload,
        selectedState: workspace.selectedState,
        setSelectedState,
        selectedDistrict: workspace.selectedDistrict,
        setSelectedDistrict,
        selectedService: workspace.selectedService,
        serviceExplicitlySelected: workspace.serviceExplicitlySelected,
        selectService,
        questionIndex: workspace.questionIndex,
        setQuestionIndex,
        answers: workspace.answers,
        conditionalAnswers: workspace.conditionalAnswers,
        setAnswer,
        setConditionalAnswer,
        checklist: workspace.checklist,
        toggleChecklistItem,
        completedRoadmapSteps: workspace.completedRoadmapSteps,
        toggleRoadmapStep,
        activeRefCode,
        savedApps: workspace.savedApps,
        saveDraftAndGoDashboard,
        generatePersonalizedPath,
        saveRoadmapAndGoDashboard,
        resumeApplication,
        startNewApplication,
        startServiceFromCatalog,
        checkPathAgain,
        deleteSavedApplication,
        mistakeFinderReport,
        mistakeCheckRunCount,
        rerunMistakeFinder,
      }}
    >
      {children}
    </SevaPathContext.Provider>
  );
}

export function useSevaPath() {
  const ctx = useContext(SevaPathContext);
  if (!ctx) throw new Error('useSevaPath must be used inside SevaPathProvider');
  return ctx;
}
