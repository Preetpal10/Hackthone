import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  buildPersonalizedChecklist,
  generateRefCode,
  getDistrictsForRegion,
  INITIAL_SAVED_APPLICATIONS,
  SERVICES,
} from '../data/sevapathData';
import { ChecklistItem, RoutePage, SavedApplication, ServiceId } from '../types';

const STORAGE_KEY = 'sevapath_workspace_v1';

const VALID_PAGES: RoutePage[] = [
  'home',
  'explore',
  'state',
  'district',
  'service',
  'questionnaire',
  'review',
  'results',
  'checklist',
  'warnings',
  'roadmap',
  'my-applications',
  'print',
  'how-it-works',
];

interface PersistedWorkspace {
  selectedState: string;
  selectedDistrict: string;
  selectedService: ServiceId;
  activeAppId: string;
  questionIndex: number;
  answers: Record<string, string>;
  conditionalAnswers: Record<string, string>;
  checklist: ChecklistItem[];
  savedApps: SavedApplication[];
}

interface SevaPathContextValue {
  page: RoutePage;
  navigate: (target: RoutePage) => void;
  selectedState: string;
  setSelectedState: (stateName: string) => void;
  selectedDistrict: string;
  setSelectedDistrict: (districtName: string) => void;
  selectedService: ServiceId;
  selectService: (serviceId: ServiceId) => void;
  questionIndex: number;
  setQuestionIndex: (idx: number) => void;
  answers: Record<string, string>;
  conditionalAnswers: Record<string, string>;
  setAnswer: (questionId: string, optionId: string) => void;
  setConditionalAnswer: (conditionalId: string, optionId: string) => void;
  checklist: ChecklistItem[];
  toggleChecklistItem: (itemId: string) => void;
  activeRefCode: string;
  savedApps: SavedApplication[];
  saveDraftAndGoDashboard: () => void;
  generatePersonalizedPath: () => void;
  resumeApplication: (appId: string, targetPage?: RoutePage) => void;
  startNewApplication: (presetServiceId?: ServiceId) => void;
  deleteSavedApplication: (appId: string) => void;
}

const SevaPathContext = createContext<SevaPathContextValue | null>(null);

function getDefaultAnswers(serviceId: ServiceId): Record<string, string> {
  const svc = SERVICES[serviceId];
  const defaults: Record<string, string> = {};
  svc.questions.forEach((q) => {
    if (q.options.length > 0) {
      defaults[q.id] = q.options[0].id;
    }
  });
  return defaults;
}

function getDefaultConditionalAnswers(serviceId: ServiceId): Record<string, string> {
  const svc = SERVICES[serviceId];
  const defaults: Record<string, string> = {};
  svc.questions.forEach((q) => {
    const firstOpt = q.options[0];
    if (firstOpt?.conditional && firstOpt.conditional.options.length > 0) {
      defaults[firstOpt.conditional.id] = firstOpt.conditional.options[0].id;
    }
  });
  return defaults;
}

function createInitialWorkspace(): PersistedWorkspace {
  const defaultService: ServiceId = 'income';
  const defaultAnswers = INITIAL_SAVED_APPLICATIONS[0].answers;
  const defaultConds = INITIAL_SAVED_APPLICATIONS[0].conditionalAnswers;
  return {
    selectedState: 'Himachal Pradesh',
    selectedDistrict: 'Shimla',
    selectedService: defaultService,
    activeAppId: INITIAL_SAVED_APPLICATIONS[0].id,
    questionIndex: 1,
    answers: defaultAnswers,
    conditionalAnswers: defaultConds,
    checklist: INITIAL_SAVED_APPLICATIONS[0].checklist,
    savedApps: INITIAL_SAVED_APPLICATIONS,
  };
}

function loadWorkspace(): PersistedWorkspace {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialWorkspace();
    const parsed = JSON.parse(raw) as Partial<PersistedWorkspace>;
    const initial = createInitialWorkspace();
    return {
      selectedState: parsed.selectedState || initial.selectedState,
      selectedDistrict: parsed.selectedDistrict || initial.selectedDistrict,
      selectedService: parsed.selectedService || initial.selectedService,
      activeAppId: parsed.activeAppId || initial.activeAppId,
      questionIndex: typeof parsed.questionIndex === 'number' ? parsed.questionIndex : 1,
      answers: parsed.answers || initial.answers,
      conditionalAnswers: parsed.conditionalAnswers || initial.conditionalAnswers,
      checklist: Array.isArray(parsed.checklist) && parsed.checklist.length > 0 ? parsed.checklist : initial.checklist,
      savedApps: Array.isArray(parsed.savedApps) && parsed.savedApps.length > 0 ? parsed.savedApps : initial.savedApps,
    };
  } catch {
    return createInitialWorkspace();
  }
}

function parseHashRoute(): RoutePage {
  const hash = window.location.hash.replace(/^#\/?/, '').trim() as RoutePage;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export function SevaPathProvider({ children }: { children: React.ReactNode }) {
  const [page, setPage] = useState<RoutePage>(() => parseHashRoute());
  const [workspace, setWorkspace] = useState<PersistedWorkspace>(() => loadWorkspace());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(workspace));
    } catch {
      // Ignore storage quota errors
    }
  }, [workspace]);

  useEffect(() => {
    const handleHashChange = () => {
      setPage(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((target: RoutePage) => {
    window.location.hash = `#/${target}`;
    setPage(target);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const setSelectedState = useCallback((stateName: string) => {
    setWorkspace((prev) => {
      const validDistricts = getDistrictsForRegion(stateName);
      const nextDistrict =
        stateName === 'Himachal Pradesh'
          ? validDistricts.find((d) => d.name === 'Shimla')?.name || validDistricts[0].name
          : validDistricts[0].name;
      return {
        ...prev,
        selectedState: stateName,
        selectedDistrict: nextDistrict,
      };
    });
  }, []);

  const setSelectedDistrict = useCallback((districtName: string) => {
    setWorkspace((prev) => ({
      ...prev,
      selectedDistrict: districtName,
    }));
  }, []);

  const selectService = useCallback((serviceId: ServiceId) => {
    setWorkspace((prev) => {
      if (prev.selectedService === serviceId) return prev;
      const defaultAnswers = getDefaultAnswers(serviceId);
      const defaultConds = getDefaultConditionalAnswers(serviceId);
      return {
        ...prev,
        selectedService: serviceId,
        questionIndex: 0,
        answers: defaultAnswers,
        conditionalAnswers: defaultConds,
        checklist: buildPersonalizedChecklist(
          serviceId,
          prev.selectedState,
          prev.selectedDistrict,
          defaultAnswers,
          defaultConds
        ),
      };
    });
  }, []);

  const setQuestionIndex = useCallback((idx: number) => {
    setWorkspace((prev) => ({
      ...prev,
      questionIndex: idx,
    }));
  }, []);

  const setAnswer = useCallback((questionId: string, optionId: string) => {
    setWorkspace((prev) => {
      const nextAnswers = { ...prev.answers, [questionId]: optionId };
      const svc = SERVICES[prev.selectedService];
      const q = svc.questions.find((item) => item.id === questionId);
      const selectedOpt = q?.options.find((opt) => opt.id === optionId);
      const nextConds = { ...prev.conditionalAnswers };
      if (selectedOpt?.conditional && !nextConds[selectedOpt.conditional.id]) {
        nextConds[selectedOpt.conditional.id] = selectedOpt.conditional.options[0].id;
      }
      return {
        ...prev,
        answers: nextAnswers,
        conditionalAnswers: nextConds,
      };
    });
  }, []);

  const setConditionalAnswer = useCallback((conditionalId: string, optionId: string) => {
    setWorkspace((prev) => ({
      ...prev,
      conditionalAnswers: {
        ...prev.conditionalAnswers,
        [conditionalId]: optionId,
      },
    }));
  }, []);

  const toggleChecklistItem = useCallback((itemId: string) => {
    setWorkspace((prev) => {
      const nextChecklist = prev.checklist.map((item) =>
        item.id === itemId ? { ...item, done: !item.done } : item
      );
      const nextSavedApps = prev.savedApps.map((app) =>
        app.id === prev.activeAppId ? { ...app, checklist: nextChecklist } : app
      );
      return {
        ...prev,
        checklist: nextChecklist,
        savedApps: nextSavedApps,
      };
    });
  }, []);

  const saveDraftAndGoDashboard = useCallback(() => {
    setWorkspace((prev) => {
      const refCode = generateRefCode(prev.selectedState, prev.selectedDistrict, prev.selectedService);
      const existing = prev.savedApps.find(
        (a) =>
          a.id === prev.activeAppId ||
          (a.serviceId === prev.selectedService &&
            a.stateName === prev.selectedState &&
            a.districtName === prev.selectedDistrict)
      );
      const appId = existing?.id || `app-${Date.now()}`;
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
        checklist: prev.checklist,
        updatedAt: '2026-12-02',
      };
      const updatedApps = existing
        ? prev.savedApps.map((a) => (a.id === existing.id ? newEntry : a))
        : [newEntry, ...prev.savedApps];
      return {
        ...prev,
        activeAppId: appId,
        savedApps: updatedApps,
      };
    });
    navigate('my-applications');
  }, [navigate]);

  const generatePersonalizedPath = useCallback(() => {
    setWorkspace((prev) => {
      const nextChecklist = buildPersonalizedChecklist(
        prev.selectedService,
        prev.selectedState,
        prev.selectedDistrict,
        prev.answers,
        prev.conditionalAnswers
      );
      const refCode = generateRefCode(prev.selectedState, prev.selectedDistrict, prev.selectedService);
      const existing = prev.savedApps.find(
        (a) =>
          a.serviceId === prev.selectedService &&
          a.stateName === prev.selectedState &&
          a.districtName === prev.selectedDistrict
      );
      const appId = existing?.id || `app-${Date.now()}`;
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
        updatedAt: '2026-12-02',
      };
      const updatedApps = existing
        ? prev.savedApps.map((a) => (a.id === existing.id ? readyEntry : a))
        : [readyEntry, ...prev.savedApps];
      return {
        ...prev,
        activeAppId: appId,
        checklist: nextChecklist,
        savedApps: updatedApps,
      };
    });
    navigate('results');
  }, [navigate]);

  const resumeApplication = useCallback(
    (appId: string, targetPage?: RoutePage) => {
      const found = workspace.savedApps.find((a) => a.id === appId);
      if (!found) return;
      setWorkspace((prev) => ({
        ...prev,
        activeAppId: found.id,
        selectedState: found.stateName,
        selectedDistrict: found.districtName,
        selectedService: found.serviceId,
        questionIndex: found.currentQuestionIndex,
        answers: found.answers,
        conditionalAnswers: found.conditionalAnswers,
        checklist: found.checklist,
      }));
      if (targetPage) {
        navigate(targetPage);
      } else {
        navigate(found.status === 'ready' ? 'results' : 'questionnaire');
      }
    },
    [navigate, workspace.savedApps]
  );

  const startNewApplication = useCallback(
    (presetServiceId?: ServiceId) => {
      if (presetServiceId) {
        selectService(presetServiceId);
      }
      navigate('state');
    },
    [navigate, selectService]
  );

  const deleteSavedApplication = useCallback((appId: string) => {
    setWorkspace((prev) => ({
      ...prev,
      savedApps: prev.savedApps.filter((a) => a.id !== appId),
    }));
  }, []);

  const activeRefCode = generateRefCode(
    workspace.selectedState,
    workspace.selectedDistrict,
    workspace.selectedService
  );

  return (
    <SevaPathContext.Provider
      value={{
        page,
        navigate,
        selectedState: workspace.selectedState,
        setSelectedState,
        selectedDistrict: workspace.selectedDistrict,
        setSelectedDistrict,
        selectedService: workspace.selectedService,
        selectService,
        questionIndex: workspace.questionIndex,
        setQuestionIndex,
        answers: workspace.answers,
        conditionalAnswers: workspace.conditionalAnswers,
        setAnswer,
        setConditionalAnswer,
        checklist: workspace.checklist,
        toggleChecklistItem,
        activeRefCode,
        savedApps: workspace.savedApps,
        saveDraftAndGoDashboard,
        generatePersonalizedPath,
        resumeApplication,
        startNewApplication,
        deleteSavedApplication,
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
