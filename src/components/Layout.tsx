import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  FileText,
  FolderCheck,
  LogIn,
  LogOut,
  Menu,
  ShieldAlert,
  Sparkles,
  User,
  Users,
  X,
} from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';
import { RoutePage } from '../types';
import { ApplicationStepper } from './ApplicationStepper';

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'CZ';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function Layout({ children }: { children: React.ReactNode }) {
  const {
    page,
    navigate,
    isLoggedIn,
    activeAccount,
    accounts,
    activeAccountId,
    profile,
    logout,
    switchAccount,
    mistakeFinderReport,
  } = useSevaPath();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setProfileMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setProfileMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNav = (target: RoutePage) => {
    setMobileMenuOpen(false);
    setProfileMenuOpen(false);
    navigate(target);
  };

  const isHomeActive = page === 'home';
  const isServicesActive = page === 'explore' || page === 'service' || page === 'state' || page === 'district';
  const isHowItWorksActive = page === 'how-it-works';
  const isMyAppsActive = page === 'my-applications';

  const issueCount =
    mistakeFinderReport.criticalIssues.length +
    mistakeFinderReport.missingDocuments.length +
    mistakeFinderReport.possibleErrors.length;

  const displayName = profile.fullName.trim() || activeAccount.label;
  const initials = getInitials(displayName);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface-container text-light-on-surface font-body antialiased">
      {/* Clean Minimal Top Navigation */}
      <header className="no-print sticky top-0 z-40 border-b border-light-outline-variant bg-light-surface/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-2 lg:gap-4 px-4 sm:px-6">
          {/* Left: Brand Lockup */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex items-center gap-2 text-left rounded-lg shrink-0 cursor-pointer"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy text-white shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />
                <path
                  d="M12 4.5L14.1 9.9L19.5 12L14.1 14.1L12 19.5L9.9 14.1L4.5 12L9.9 9.9L12 4.5Z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span className="font-headline text-[18px] font-bold tracking-tight text-navy whitespace-nowrap">
              Seva<span className="text-primary">Path</span>
            </span>
          </button>

          {/* Center: Primary Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-0.5 lg:gap-1 min-w-0">
            <button
              type="button"
              onClick={() => handleNav('home')}
              aria-current={isHomeActive ? 'page' : undefined}
              className={`rounded-lg px-2.5 lg:px-3.5 py-2 font-label text-[13px] lg:text-[14px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                isHomeActive ? 'bg-light-surface-tint text-primary' : 'text-light-on-surface-variant hover:text-navy hover:bg-light-surface-container'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNav('explore')}
              aria-current={isServicesActive ? 'page' : undefined}
              className={`rounded-lg px-2.5 lg:px-3.5 py-2 font-label text-[13px] lg:text-[14px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                isServicesActive ? 'bg-light-surface-tint text-primary' : 'text-light-on-surface-variant hover:text-navy hover:bg-light-surface-container'
              }`}
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => handleNav('how-it-works')}
              aria-current={isHowItWorksActive ? 'page' : undefined}
              className={`rounded-lg px-2.5 lg:px-3.5 py-2 font-label text-[13px] lg:text-[14px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                isHowItWorksActive ? 'bg-light-surface-tint text-primary' : 'text-light-on-surface-variant hover:text-navy hover:bg-light-surface-container'
              }`}
            >
              How It Works
            </button>
          </nav>

          {/* Right: My Applications & Profile Dropdown */}
          <div className="flex items-center gap-2 lg:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('my-applications')}
              aria-current={isMyAppsActive ? 'page' : undefined}
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-lg border px-2.5 lg:px-3.5 py-2 font-label text-[12px] lg:text-[13px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                isMyAppsActive
                  ? 'border-primary bg-light-surface-tint text-primary'
                  : 'border-light-outline bg-light-surface text-navy hover:bg-light-surface-container'
              }`}
            >
              <FileText className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
              <span>My Applications</span>
            </button>

            {isLoggedIn ? (
              <div className="relative hidden md:block" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setProfileMenuOpen((v) => !v)}
                  aria-expanded={profileMenuOpen}
                  aria-haspopup="menu"
                  aria-label="Open citizen profile menu"
                  className="inline-flex items-center gap-2 rounded-lg border border-light-outline bg-light-surface px-2 lg:px-2.5 py-1.5 hover:bg-light-surface-container transition-colors cursor-pointer"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-navy text-white font-label text-[11px] font-bold shrink-0">
                    {initials}
                  </span>
                  <span className="font-label text-[13px] font-semibold text-navy max-w-[92px] lg:max-w-[130px] truncate">
                    {displayName}
                  </span>
                  <ChevronDown className="h-4 w-4 text-grey shrink-0" aria-hidden="true" />
                </button>

                {profileMenuOpen && (
                  <div
                    role="menu"
                    aria-label="Citizen account menu"
                    className="absolute right-0 mt-2 w-72 rounded-xl border border-light-outline-variant bg-light-surface p-2 shadow-lg z-50"
                  >
                    <div className="px-3 py-2.5 border-b border-light-outline-variant mb-1">
                      <p className="font-title text-[14px] font-semibold text-navy truncate">{displayName}</p>
                      <p className="font-body text-[12px] text-grey truncate">
                        {activeAccount.isDemo ? `${activeAccount.badge} (Demo Workspace)` : activeAccount.badge}
                      </p>
                    </div>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleNav('my-applications')}
                      className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-left font-label text-[13px] font-medium text-navy hover:bg-light-surface-container cursor-pointer"
                    >
                      <FileText className="h-4 w-4 text-grey shrink-0" aria-hidden="true" />
                      <span>Citizen Dashboard</span>
                    </button>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleNav('profile')}
                      className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-left font-label text-[13px] font-medium text-navy hover:bg-light-surface-container cursor-pointer"
                    >
                      <User className="h-4 w-4 text-grey shrink-0" aria-hidden="true" />
                      <span>My Profile</span>
                    </button>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleNav('documents')}
                      className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-left font-label text-[13px] font-medium text-navy hover:bg-light-surface-container cursor-pointer"
                    >
                      <FolderCheck className="h-4 w-4 text-grey shrink-0" aria-hidden="true" />
                      <span>My Documents</span>
                    </button>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleNav('mistake-finder')}
                      className="w-full flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-left font-label text-[13px] font-medium text-navy hover:bg-light-surface-container cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        <ShieldAlert className="h-4 w-4 text-grey shrink-0" aria-hidden="true" />
                        <span>Early Mistake Finder</span>
                      </span>
                      {issueCount > 0 && (
                        <span className="rounded-full bg-light-warning-container px-2 py-0.5 font-mono text-[11px] font-semibold text-light-on-warning-container tabular-nums">
                          {issueCount}
                        </span>
                      )}
                    </button>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleNav('ai-assistant')}
                      className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-left font-label text-[13px] font-medium text-navy hover:bg-light-surface-container cursor-pointer"
                    >
                      <Sparkles className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                      <span>AI Citizen Advisor</span>
                    </button>

                    <div className="my-1.5 border-t border-light-outline-variant pt-1.5">
                      <div className="px-3 py-1 flex items-center gap-1.5 font-label text-[11px] font-semibold uppercase tracking-wider text-grey">
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Switch Demo Account</span>
                      </div>
                      <div className="flex flex-col gap-0.5">
                        {accounts.map((acc) => {
                          const isCurrent = acc.id === activeAccountId;
                          return (
                            <button
                              key={acc.id}
                              type="button"
                              role="menuitem"
                              onClick={() => {
                                switchAccount(acc.id);
                                setProfileMenuOpen(false);
                              }}
                              className={`w-full flex items-center justify-between gap-2 rounded-lg px-3 py-1.5 text-left text-[13px] transition-colors cursor-pointer ${
                                isCurrent
                                  ? 'bg-light-surface-tint font-semibold text-primary'
                                  : 'text-navy hover:bg-light-surface-container'
                              }`}
                            >
                              <span className="truncate">{acc.label}</span>
                              {isCurrent && <Check className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-1.5 border-t border-light-outline-variant pt-1.5">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          logout();
                          setProfileMenuOpen(false);
                        }}
                        className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-left font-label text-[13px] font-semibold text-error hover:bg-light-error-container/50 cursor-pointer"
                      >
                        <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Logout</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => handleNav('auth')}
                className="hidden md:inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 font-label text-[13px] font-semibold text-white hover:bg-[#1E46B8] whitespace-nowrap transition-colors cursor-pointer"
              >
                <LogIn className="h-4 w-4" aria-hidden="true" />
                <span>Login / Register</span>
              </button>
            )}

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-light-outline bg-light-surface text-navy hover:bg-light-surface-container cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-light-outline-variant bg-light-surface px-4 py-4 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={`rounded-lg px-3 py-2 text-left font-label text-[14px] font-semibold ${
                isHomeActive ? 'bg-light-surface-tint text-primary' : 'text-navy'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNav('explore')}
              className={`rounded-lg px-3 py-2 text-left font-label text-[14px] font-semibold ${
                isServicesActive ? 'bg-light-surface-tint text-primary' : 'text-navy'
              }`}
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => handleNav('how-it-works')}
              className={`rounded-lg px-3 py-2 text-left font-label text-[14px] font-semibold ${
                isHowItWorksActive ? 'bg-light-surface-tint text-primary' : 'text-navy'
              }`}
            >
              How It Works
            </button>
            <button
              type="button"
              onClick={() => handleNav('my-applications')}
              className={`rounded-lg px-3 py-2 text-left font-label text-[14px] font-semibold ${
                isMyAppsActive ? 'bg-light-surface-tint text-primary' : 'text-navy'
              }`}
            >
              My Applications
            </button>

            <div className="my-2 border-t border-light-outline-variant pt-2 flex flex-col gap-1">
              <button
                type="button"
                onClick={() => handleNav('profile')}
                className="rounded-lg px-3 py-2 text-left font-label text-[14px] font-medium text-navy hover:bg-light-surface-container"
              >
                My Profile
              </button>
              <button
                type="button"
                onClick={() => handleNav('documents')}
                className="rounded-lg px-3 py-2 text-left font-label text-[14px] font-medium text-navy hover:bg-light-surface-container"
              >
                My Documents
              </button>
              <button
                type="button"
                onClick={() => handleNav('mistake-finder')}
                className="rounded-lg px-3 py-2 text-left font-label text-[14px] font-medium text-navy hover:bg-light-surface-container flex items-center justify-between"
              >
                <span>Early Mistake Finder</span>
                {issueCount > 0 && (
                  <span className="rounded-full bg-light-warning-container px-2 py-0.5 font-mono text-[11px] font-semibold text-light-on-warning-container tabular-nums">
                    {issueCount}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => handleNav('ai-assistant')}
                className="rounded-lg px-3 py-2 text-left font-label text-[14px] font-medium text-primary hover:bg-light-surface-container flex items-center gap-2"
              >
                <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>AI Citizen Advisor</span>
              </button>
            </div>

            {isLoggedIn ? (
              <div className="border-t border-light-outline-variant pt-3 flex flex-col gap-2">
                <label className="flex flex-col gap-1 px-1">
                  <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey">
                    Switch Demo Account
                  </span>
                  <select
                    aria-label="Switch citizen account mobile"
                    value={activeAccountId}
                    onChange={(e) => {
                      switchAccount(e.target.value);
                      setMobileMenuOpen(false);
                    }}
                    className="rounded-lg border border-light-outline bg-light-surface-container px-3 py-2 font-label text-[13px] font-semibold text-navy"
                  >
                    {accounts.map((acc) => (
                      <option key={acc.id} value={acc.id}>
                        {acc.label} ({acc.badge})
                      </option>
                    ))}
                  </select>
                </label>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="mx-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-light-outline px-3 py-2 font-label text-[13px] font-semibold text-error"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="border-t border-light-outline-variant pt-3 px-1">
                <button
                  type="button"
                  onClick={() => handleNav('auth')}
                  className="w-full sp-btn-primary"
                >
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  <span>Login / Register</span>
                </button>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Workflow Stepper (automatically shown on application workflow routes) */}
      <ApplicationStepper />

      {children}

      {/* Clean Minimal Footer */}
      <footer className="no-print border-t border-light-outline-variant bg-light-surface py-10 mt-auto">
        <div className="mx-auto flex max-w-[1200px] flex-col md:flex-row items-start md:items-center justify-between gap-6 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy text-white shrink-0">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 4.5L14.1 9.9L19.5 12L14.1 14.1L12 19.5L9.9 14.1L4.5 12L9.9 9.9L12 4.5Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <p className="font-title text-[15px] font-semibold text-navy">SevaPath</p>
              <p className="font-body text-[13px] text-grey">
                Citizen Service Pathfinder · Application guidance only
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 font-body text-[13px] text-grey">
            <button
              type="button"
              onClick={() => handleNav('explore')}
              className="hover:text-navy transition-colors cursor-pointer"
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => handleNav('how-it-works')}
              className="hover:text-navy transition-colors cursor-pointer"
            >
              How It Works
            </button>
            <button
              type="button"
              onClick={() => handleNav('profile')}
              className="hover:text-navy transition-colors cursor-pointer"
            >
              My Profile
            </button>
            <button
              type="button"
              onClick={() => handleNav('documents')}
              className="hover:text-navy transition-colors cursor-pointer"
            >
              My Documents
            </button>
            <button
              type="button"
              onClick={() => handleNav('mistake-finder')}
              className="hover:text-navy transition-colors cursor-pointer"
            >
              Mistake Finder
            </button>
            <button
              type="button"
              onClick={() => handleNav('ai-assistant')}
              className="hover:text-navy transition-colors cursor-pointer"
            >
              AI Citizen Advisor
            </button>
            <button
              type="button"
              onClick={() => handleNav('state')}
              className="hover:text-navy transition-colors cursor-pointer"
            >
              States &amp; UTs
            </button>
            <span className="text-grey/80">Data stays in your browser</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
