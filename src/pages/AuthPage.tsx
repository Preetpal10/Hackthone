import { ArrowRight, LogOut, ShieldCheck } from 'lucide-react';
import { CitizenAuthGate } from '../components/CitizenAuthGate';
import { useSevaPath } from '../context/SevaPathContext';

export function AuthPage() {
  const { isLoggedIn, activeAccount, profile, logout, navigate } = useSevaPath();
  const displayName = profile.fullName.trim() || activeAccount.label;

  return (
    <div className="flex-1 flex flex-col">
      {isLoggedIn && (
        <div className="mx-auto w-full max-w-[1120px] px-6 pt-8">
          <div className="sp-card border-primary/30 bg-light-surface-tint p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-success shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-title text-[15px] font-semibold text-navy">
                  Currently signed in as {displayName}
                </p>
                <p className="font-body text-[13px] text-grey">
                  You can go to your Citizen Dashboard, switch demo profiles below, or log out while keeping saved data.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={logout}
                className="sp-btn-secondary px-3.5 py-2 text-[13px] text-error"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>Logout</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('my-applications')}
                className="sp-btn-primary px-4 py-2 text-[13px]"
              >
                <span>Go to Citizen Dashboard</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}

      <CitizenAuthGate />
    </div>
  );
}
