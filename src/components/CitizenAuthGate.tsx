import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  LogIn,
  MapPin,
  ShieldCheck,
  UserCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';
import { SERVICES } from '../data/sevapathData';
import { validateRegistrationInput } from '../services/authService';

interface CitizenAuthGateProps {
  sectionTitle?: string;
}

export function CitizenAuthGate({ sectionTitle }: CitizenAuthGateProps) {
  const { accounts, loginAccount, loginWithCredentials, registerAccount } = useSevaPath();

  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');

  // Login form state
  const [identifier, setIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Registration form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [regError, setRegError] = useState<string | null>(null);

  const demoAccounts = accounts.filter((acc) => acc.isDemo);
  const registeredAccounts = accounts.filter((acc) => !acc.isDemo);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = loginWithCredentials(identifier, loginPassword);
    if (!res.ok) {
      setLoginError(res.error || 'Unable to sign in with these credentials.');
      return;
    }
    setLoginError(null);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateRegistrationInput({
      fullName,
      email,
      password: regPassword,
      confirmPassword,
      existingAccounts: accounts,
    });
    if (!validation.valid) {
      setRegError(validation.error || 'Please check the registration fields.');
      return;
    }
    const res = registerAccount({ fullName, email, password: regPassword });
    if (!res.ok) {
      setRegError(res.error || 'Unable to create account.');
      return;
    }
    setRegError(null);
  };

  const scrollToDemoSection = () => {
    const el = document.getElementById('demo-accounts-panel');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main className="flex-1 py-10">
      <div className="mx-auto max-w-[1120px] px-6 flex flex-col gap-7">
        {/* Entry Header */}
        <section className="sp-card p-6 sm:p-8 bg-light-surface">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-2">
                <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary">
                  CITIZEN WORKSPACE ACCESS
                </span>
                <span className="rounded-md bg-light-warning-container px-2.5 py-0.5 font-label text-[11px] font-semibold text-light-on-warning-container">
                  Demo Mode – Fictional Citizen Profiles
                </span>
              </div>
              <h1 className="font-display text-[30px] leading-[38px] md:text-[38px] md:leading-[46px] tracking-[-0.6px] font-bold text-navy">
                SEVAPATH
              </h1>
              <p className="font-title text-[17px] font-medium text-primary mt-0.5">
                Your Personal Government Service Assistant
              </p>
              {sectionTitle ? (
                <p className="font-body text-[14px] text-grey mt-2">
                  Sign in, create a local citizen account, or choose a demo profile below to open{' '}
                  <strong className="text-navy">{sectionTitle}</strong>.
                </p>
              ) : (
                <p className="font-body text-[14px] text-grey mt-2">
                  Sign in to your local workspace, register a new citizen account, or try a pre-filled demo citizen.
                </p>
              )}
            </div>

            <div className="rounded-xl border border-light-outline-variant bg-light-surface-container px-4 py-3.5 max-w-sm">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="h-5 w-5 text-success shrink-0 mt-0.5" aria-hidden="true" />
                <p className="font-body text-[12px] leading-[18px] text-grey">
                  <strong className="text-navy">Prototype Storage Notice:</strong> Accounts and workspaces are stored
                  locally in your browser&apos;s <code className="font-mono">localStorage</code> for demonstration
                  only — not production security. Never enter Aadhaar, PAN, or Passport numbers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Main 2-Column Access Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Option 1 & 2: Login & Create Account */}
          <section className="lg:col-span-6 sp-card p-6 sm:p-7">
            <div
              role="tablist"
              aria-label="Account authentication mode"
              className="grid grid-cols-2 gap-2 rounded-xl bg-light-surface-container p-1.5 mb-6"
            >
              <button
                type="button"
                role="tab"
                aria-selected={authTab === 'login'}
                onClick={() => {
                  setAuthTab('login');
                  setRegError(null);
                }}
                className={`flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 font-label text-[13px] font-semibold transition-colors cursor-pointer ${
                  authTab === 'login'
                    ? 'bg-light-surface text-primary shadow-sm border border-light-outline-variant'
                    : 'text-grey hover:text-navy'
                }`}
              >
                <LogIn className="h-4 w-4" aria-hidden="true" />
                <span>Login</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={authTab === 'register'}
                onClick={() => {
                  setAuthTab('register');
                  setLoginError(null);
                }}
                className={`flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 font-label text-[13px] font-semibold transition-colors cursor-pointer ${
                  authTab === 'register'
                    ? 'bg-light-surface text-primary shadow-sm border border-light-outline-variant'
                    : 'text-grey hover:text-navy'
                }`}
              >
                <UserPlus className="h-4 w-4" aria-hidden="true" />
                <span>Create Account</span>
              </button>
            </div>

            {authTab === 'login' ? (
              <form onSubmit={handleLoginSubmit} noValidate className="flex flex-col gap-4">
                <div>
                  <h2 className="font-title text-[19px] font-semibold text-navy">Citizen Login</h2>
                  <p className="font-body text-[13px] text-grey mt-0.5">
                    Sign in using your registered email or demo username (demo password:{' '}
                    <code className="font-mono text-navy">demo123</code>).
                  </p>
                </div>

                {loginError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-lg border border-error/30 bg-light-error-container px-4 py-3 text-[13px] font-medium text-light-on-error-container"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{loginError}</span>
                  </div>
                )}

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[13px] font-semibold text-navy">Email or Username</span>
                  <input
                    type="text"
                    autoComplete="username"
                    value={identifier}
                    onChange={(e) => {
                      setIdentifier(e.target.value);
                      if (loginError) setLoginError(null);
                    }}
                    placeholder="e.g. citizen@example.com or rahul"
                    className="rounded-lg border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-[14px] text-navy focus:border-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[13px] font-semibold text-navy">Password</span>
                  <div className="relative flex items-center">
                    <input
                      type={showLoginPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={loginPassword}
                      onChange={(e) => {
                        setLoginPassword(e.target.value);
                        if (loginError) setLoginError(null);
                      }}
                      placeholder="Enter your password"
                      className="w-full rounded-lg border border-light-outline bg-light-surface pl-3.5 pr-11 py-2.5 font-body text-[14px] text-navy focus:border-primary focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword((v) => !v)}
                      aria-label={showLoginPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-md text-grey hover:text-navy cursor-pointer"
                    >
                      {showLoginPassword ? (
                        <EyeOff className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </label>

                <button type="submit" className="w-full sp-btn-primary py-3 mt-1">
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  <span>Login to Citizen Dashboard</span>
                </button>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-light-outline-variant text-[13px]">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthTab('register');
                      setLoginError(null);
                    }}
                    className="font-label font-semibold text-primary hover:underline cursor-pointer"
                  >
                    New citizen? Create Account
                  </button>
                  <button
                    type="button"
                    onClick={scrollToDemoSection}
                    className="font-label font-semibold text-grey hover:text-navy cursor-pointer"
                  >
                    Or use Demo Accounts →
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit} noValidate className="flex flex-col gap-4">
                <div>
                  <h2 className="font-title text-[19px] font-semibold text-navy">Create Citizen Account</h2>
                  <p className="font-body text-[13px] text-grey mt-0.5">
                    Start a fresh isolated citizen workspace saved locally in your browser.
                  </p>
                </div>

                {regError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-lg border border-error/30 bg-light-error-container px-4 py-3 text-[13px] font-medium text-light-on-error-container"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{regError}</span>
                  </div>
                )}

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[13px] font-semibold text-navy">Full Name</span>
                  <input
                    type="text"
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (regError) setRegError(null);
                    }}
                    placeholder="Enter your full name"
                    className="rounded-lg border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-[14px] text-navy focus:border-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[13px] font-semibold text-navy">Email Address</span>
                  <input
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (regError) setRegError(null);
                    }}
                    placeholder="citizen@example.com"
                    className="rounded-lg border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-[14px] text-navy focus:border-primary focus:outline-none"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[13px] font-semibold text-navy">Password</span>
                    <div className="relative flex items-center">
                      <input
                        type={showRegPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        value={regPassword}
                        onChange={(e) => {
                          setRegPassword(e.target.value);
                          if (regError) setRegError(null);
                        }}
                        placeholder="Min 4 characters"
                        className="w-full rounded-lg border border-light-outline bg-light-surface pl-3.5 pr-10 py-2.5 font-body text-[14px] text-navy focus:border-primary focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowRegPassword((v) => !v)}
                        aria-label={showRegPassword ? 'Hide registration password' : 'Show registration password'}
                        className="absolute right-2 inline-flex h-8 w-8 items-center justify-center rounded-md text-grey hover:text-navy cursor-pointer"
                      >
                        {showRegPassword ? (
                          <EyeOff className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Eye className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[13px] font-semibold text-navy">Confirm Password</span>
                    <div className="relative flex items-center">
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        value={confirmPassword}
                        onChange={(e) => {
                          setConfirmPassword(e.target.value);
                          if (regError) setRegError(null);
                        }}
                        placeholder="Re-enter password"
                        className="w-full rounded-lg border border-light-outline bg-light-surface pl-3.5 pr-10 py-2.5 font-body text-[14px] text-navy focus:border-primary focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword((v) => !v)}
                        aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                        className="absolute right-2 inline-flex h-8 w-8 items-center justify-center rounded-md text-grey hover:text-navy cursor-pointer"
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Eye className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </label>
                </div>

                <div className="rounded-lg border border-light-outline-variant bg-light-surface-container px-3.5 py-2.5 font-body text-[12px] leading-[18px] text-grey">
                  Local Prototype Notice: Stored only in browser <code className="font-mono">localStorage</code> (not
                  production security). Do not enter Aadhaar, PAN, or Passport numbers.
                </div>

                <button type="submit" className="w-full sp-btn-primary py-3 mt-1">
                  <UserPlus className="h-4 w-4" aria-hidden="true" />
                  <span>Create Account</span>
                </button>

                <div className="flex items-center justify-between pt-3 border-t border-light-outline-variant text-[13px]">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthTab('login');
                      setRegError(null);
                    }}
                    className="font-label font-semibold text-primary hover:underline cursor-pointer"
                  >
                    Already have an account? Login
                  </button>
                </div>
              </form>
            )}
          </section>

          {/* Option 3: Continue with Demo Account */}
          <section id="demo-accounts-panel" className="lg:col-span-6 flex flex-col gap-4">
            <div className="sp-card p-6 sm:p-7 flex flex-col gap-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-light-surface-tint text-primary shrink-0">
                    <Users className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-title text-[18px] font-semibold text-navy">Continue with Demo Account</h2>
                    <p className="font-body text-[13px] text-grey">
                      Instant one-click sign-in with isolated fictional profiles &amp; sample drafts.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3.5">
                {demoAccounts.map((acc) => {
                  const stateLabel = acc.demoState || acc.workspace.selectedState;
                  const districtLabel = acc.demoDistrict || acc.workspace.selectedDistrict;
                  const serviceLabel =
                    acc.demoServiceLabel || SERVICES[acc.workspace.selectedService]?.name || acc.badge;

                  return (
                    <article
                      key={acc.id}
                      className="rounded-xl border border-light-outline-variant bg-light-surface p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-primary/40 transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-title text-[16px] font-semibold text-navy">{acc.label}</h3>
                          <span className="rounded-md bg-light-primary-container px-2 py-0.5 font-label text-[10px] font-semibold text-light-on-primary-container">
                            Demo Profile
                          </span>
                        </div>

                        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-body text-[12px] text-grey">
                          <span className="inline-flex items-center gap-1 text-navy font-medium">
                            <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                            <span>
                              {stateLabel} · {districtLabel}
                            </span>
                          </span>
                          <span>·</span>
                          <span className="font-semibold text-primary">{serviceLabel}</span>
                        </div>

                        <p className="font-body text-[12px] text-grey mt-1">{acc.description}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => loginAccount(acc.id)}
                        className="sp-btn-primary px-4 py-2 text-[13px] shrink-0"
                      >
                        <span>Continue as {acc.label}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </article>
                  );
                })}
              </div>

              {registeredAccounts.length > 0 && (
                <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-2.5">
                  <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey">
                    YOUR SAVED LOCAL ACCOUNTS ({registeredAccounts.length})
                  </span>
                  {registeredAccounts.map((acc) => (
                    <div
                      key={acc.id}
                      className="rounded-xl border border-light-outline-variant bg-light-surface-container/60 p-3.5 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <UserCheck className="h-4 w-4 text-success shrink-0" aria-hidden="true" />
                        <div className="min-w-0">
                          <p className="font-title text-[14px] font-semibold text-navy truncate">{acc.label}</p>
                          <p className="font-body text-[12px] text-grey truncate">
                            {acc.email || acc.badge} · {acc.workspace.savedApps.length} saved application(s)
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => loginAccount(acc.id)}
                        className="sp-btn-secondary px-3.5 py-1.5 text-[12px] shrink-0"
                      >
                        <span>Continue as {acc.label}</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
