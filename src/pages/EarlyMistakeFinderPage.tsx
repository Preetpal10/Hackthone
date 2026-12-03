import { useCallback, useEffect, useState } from 'react';
import { MistakeFinderDashboard } from '../components/mistakeFinder/MistakeFinderDashboard';
import { useSevaPath } from '../context/SevaPathContext';
import { AiApiError, fetchAiEarlyWarningAnalysis } from '../services/ai/aiService';
import { calculateAgeFromDob } from '../services/profileService';
import {
  AiEarlyWarningResponse,
  DocumentStatus,
  MistakeActionTarget,
  WarningPriorityLevel,
} from '../types';

export function EarlyMistakeFinderPage() {
  const {
    profile,
    profileCompleteness,
    documents,
    answers,
    conditionalAnswers,
    mistakeFinderReport,
    mistakeCheckRunCount,
    rerunMistakeFinder,
    updateDocumentStatus,
    generatePersonalizedPath,
    navigate,
  } = useSevaPath();

  const [aiReport, setAiReport] = useState<AiEarlyWarningResponse | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const runAiEarlyWarningCheck = useCallback(async () => {
    setAiLoading(true);
    setAiError(null);

    const allFindings = [
      ...mistakeFinderReport.criticalIssues,
      ...mistakeFinderReport.missingDocuments,
      ...mistakeFinderReport.possibleErrors,
      ...mistakeFinderReport.confirmationNeeded,
    ];

    try {
      const result = await fetchAiEarlyWarningAnalysis({
        serviceId: mistakeFinderReport.serviceId,
        stateName: mistakeFinderReport.stateName,
        districtName: mistakeFinderReport.districtName,
        preferredLanguage: profile.preferredLanguage || 'English',
        answers,
        conditionalAnswers,
        profileSummary: {
          completenessPct: profileCompleteness.percentage,
          hasFullName: Boolean(profile.fullName.trim()),
          ageYears: calculateAgeFromDob(profile.dateOfBirth),
          hasPinCode: /^\d{6}$/.test(profile.pinCode.trim()),
          stateMatchesApplication: !profile.state || profile.state === mistakeFinderReport.stateName,
          districtMatchesApplication:
            !profile.district || profile.district === mistakeFinderReport.districtName,
          addressType: profile.addressType,
          samePermanentAndCurrentAddress: profile.samePermanentAndCurrentAddress,
          hasFatherName: Boolean(profile.fatherName.trim()),
          occupation: profile.occupation,
          educationLevel: profile.educationLevel,
        },
        readinessScore: mistakeFinderReport.readinessScore,
        overallStatus: mistakeFinderReport.overallStatus,
        deterministicFindings: allFindings.map((f) => ({
          priority: (f.priorityLevel || 'MEDIUM') as WarningPriorityLevel,
          category: f.category,
          title: f.title,
          description: f.description,
          recommendation: f.recommendation,
        })),
        documentChecks: mistakeFinderReport.documentChecks.map((dc) => ({
          title: dc.requirement.title,
          mandatory: dc.requirement.mandatory,
          status: dc.status,
          explanation: dc.explanation,
        })),
      });
      setAiReport(result);
    } catch (err) {
      setAiReport(null);
      if (err instanceof AiApiError) {
        setAiError(err.message);
      } else {
        setAiError('Unable to reach the AI Early Warning endpoint.');
      }
    } finally {
      setAiLoading(false);
    }
  }, [
    answers,
    conditionalAnswers,
    mistakeFinderReport,
    profile.addressType,
    profile.dateOfBirth,
    profile.district,
    profile.educationLevel,
    profile.fatherName,
    profile.fullName,
    profile.occupation,
    profile.pinCode,
    profile.preferredLanguage,
    profile.samePermanentAndCurrentAddress,
    profile.state,
    profileCompleteness.percentage,
  ]);

  useEffect(() => {
    void runAiEarlyWarningCheck();
  }, [runAiEarlyWarningCheck]);

  const handleRecheckApplication = () => {
    rerunMistakeFinder();
    void runAiEarlyWarningCheck();
  };

  const handleQuickUpdateDocStatus = (docId: string, status: DocumentStatus) => {
    updateDocumentStatus(docId, status);
  };

  const handleAction = (target: MistakeActionTarget) => {
    navigate(target);
  };

  return (
    <main className="flex-1 py-10">
      <div className="mx-auto max-w-[1060px] px-6">
        <MistakeFinderDashboard
          report={mistakeFinderReport}
          profile={profile}
          documents={documents}
          runCount={mistakeCheckRunCount}
          aiReport={aiReport}
          aiLoading={aiLoading}
          aiError={aiError}
          onRerun={handleRecheckApplication}
          onQuickUpdateDocStatus={handleQuickUpdateDocStatus}
          onAction={handleAction}
          onOpenAiAssistant={() => navigate('ai-assistant')}
          onProceedResults={generatePersonalizedPath}
        />
      </div>
    </main>
  );
}
