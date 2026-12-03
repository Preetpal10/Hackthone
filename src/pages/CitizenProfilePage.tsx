import { useState } from 'react';
import { ArrowRight, FolderCheck, ShieldAlert, UserPlus, Users } from 'lucide-react';
import { CitizenAuthGate } from '../components/CitizenAuthGate';
import { CitizenProfileForm } from '../components/profile/CitizenProfileForm';
import { ProfileCompletionCard } from '../components/profile/ProfileCompletionCard';
import { ProfileSummary } from '../components/profile/ProfileSummary';
import { useSevaPath } from '../context/SevaPathContext';

export function CitizenProfilePage() {
  const {
    isLoggedIn,
    accounts,
    activeAccount,
    activeAccountId,
    switchAccount,
    createNewAccount,
    profile,
    profileCompleteness,
    updateProfile,
    navigate,
  } = useSevaPath();

  const [mode, setMode] = useState<'edit' | 'review'>('edit');
  const [newAccountName, setNewAccountName] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);

  if (!isLoggedIn) {
    return <CitizenAuthGate sectionTitle="My Profile" />;
  }

  return (
    <main className="flex-1 py-10">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Page Header */}
        <div className="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-light-outline-variant">
          <div>
            <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary">
              CITIZEN PROFILE
            </span>
            <h1 className="font-headline text-[28px] leading-[36px] md:text-[34px] md:leading-[42px] tracking-[-0.5px] font-bold text-navy mt-1">
              My Personal Profile &amp; Biodata
            </h1>
            <p className="font-body text-[15px] leading-[24px] text-grey mt-1.5 max-w-2xl">
              Maintain your personal and residential details once to pre-fill service questionnaires and verify
              eligibility across applications.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMode(mode === 'edit' ? 'review' : 'edit')}
              className="sp-btn-secondary px-4 py-2 text-[13px]"
            >
              {mode === 'edit' ? 'Review Summary' : 'Edit Form'}
            </button>
            <button
              type="button"
              onClick={() => navigate('documents')}
              className="sp-btn-secondary px-4 py-2 text-[13px]"
            >
              <FolderCheck className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>My Documents</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('explore')}
              className="sp-btn-secondary px-4 py-2 text-[13px]"
            >
              <span>Explore Services</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('state')}
              className="sp-btn-primary px-4 py-2 text-[13px]"
            >
              <span>Next: Select State</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Citizen Account Workspace Bar */}
        <section className="sp-card mb-6 p-5">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-2.5">
              <Users className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
              <div>
                <h2 className="font-title text-[16px] font-semibold text-navy">
                  Citizen Account Workspace
                </h2>
                <p className="font-body text-[12px] text-grey">
                  Demo accounts contain fictional data isolated locally in your browser.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowCreateForm((v) => !v)}
              className="sp-btn-soft px-3.5 py-2 text-[12px]"
            >
              <UserPlus className="h-4 w-4" aria-hidden="true" />
              <span>Create New Citizen Account</span>
            </button>
          </div>

          {showCreateForm && (
            <div className="mb-4 rounded-xl border border-primary/25 bg-light-surface-tint p-4 flex flex-wrap items-center gap-3">
              <input
                type="text"
                value={newAccountName}
                onChange={(e) => setNewAccountName(e.target.value)}
                placeholder="Enter new citizen name (optional)"
                className="flex-1 min-w-[200px] rounded-lg border border-light-outline bg-light-surface px-3.5 py-2 font-body text-[14px] text-navy focus:border-primary focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  createNewAccount(newAccountName);
                  setNewAccountName('');
                  setShowCreateForm(false);
                  setMode('edit');
                }}
                className="sp-btn-primary px-4 py-2 text-[13px]"
              >
                Start Clean Profile
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {accounts.map((acc) => {
              const isActive = acc.id === activeAccountId;
              return (
                <button
                  key={acc.id}
                  type="button"
                  onClick={() => switchAccount(acc.id)}
                  className={`rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                    isActive
                      ? 'border-2 border-primary bg-light-surface-tint'
                      : 'border-light-outline-variant bg-light-surface hover:border-primary/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-title text-[15px] font-semibold text-navy truncate">{acc.label}</span>
                    <span
                      className={`rounded-md px-2 py-0.5 font-label text-[10px] font-semibold shrink-0 ${
                        isActive
                          ? 'bg-primary text-white'
                          : 'bg-light-surface-container text-grey'
                      }`}
                    >
                      {isActive ? 'Active' : acc.isDemo ? 'Demo' : 'Custom'}
                    </span>
                  </div>
                  <p className="font-label text-[11px] font-semibold text-primary mt-0.5">{acc.badge}</p>
                  <p className="font-body text-[12px] text-grey mt-1 line-clamp-2">{acc.description}</p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Privacy Reminder */}
        <div className="mb-6 rounded-xl border border-light-outline-variant bg-light-surface px-4 py-3 flex items-start gap-3">
          <ShieldAlert className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <p className="font-body text-[13px] text-grey">
            Active Account: <strong className="text-navy">{activeAccount.label}</strong> · Never enter Aadhaar, PAN,
            Passport, or bank account numbers anywhere in SevaPath.
          </p>
        </div>

        {/* Main 2-column Form + Completion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            {mode === 'review' ? (
              <ProfileSummary
                profile={profile}
                completenessPct={profileCompleteness.percentage}
                onEdit={() => setMode('edit')}
                onProceedDocuments={() => navigate('documents')}
                onProceedState={() => navigate('state')}
                onProceedServices={() => navigate('explore')}
              />
            ) : (
              <CitizenProfileForm
                profile={profile}
                onSave={(patch) => updateProfile(patch)}
                onReview={() => setMode('review')}
              />
            )}
          </div>

          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <ProfileCompletionCard completeness={profileCompleteness} />
          </div>
        </div>
      </div>
    </main>
  );
}
