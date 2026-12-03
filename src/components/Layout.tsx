import React, { useState } from 'react';
import { ArrowRight, Menu, Plus, X } from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';
import { RoutePage } from '../types';

export function Layout({ children }: { children: React.ReactNode }) {
  const { page, navigate } = useSevaPath();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (target: RoutePage) => {
    setMobileMenuOpen(false);
    navigate(target);
  };

  const isExploreActive = page === 'explore' || page === 'service';
  const isHowItWorksActive = page === 'how-it-works';
  const isHomeActive = page === 'home';

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
      {/* Shared Top Navigation */}
      <header className="no-print sticky top-0 z-30 border-b border-light-outline-variant bg-light-surface">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-primary rounded shrink-0 cursor-pointer"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-navy text-white shadow-sm shrink-0">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />
                <path
                  d="M12 4.5L14.1 9.9L19.5 12L14.1 14.1L12 19.5L9.9 14.1L4.5 12L9.9 9.9L12 4.5Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-[18px] font-semibold leading-none tracking-tight text-navy whitespace-nowrap">
                Seva<span className="text-light-on-success-container">Path</span>
              </span>
              <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey mt-0.5 whitespace-nowrap">
                CITIZEN SERVICE PATHFINDER
              </span>
            </div>
          </button>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={`font-label text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isHomeActive ? 'text-light-on-success-container' : 'text-navy hover:text-primary'
              }`}
              aria-current={isHomeActive ? 'page' : undefined}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNav('explore')}
              className={`font-label text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isExploreActive ? 'text-light-on-success-container' : 'text-navy hover:text-primary'
              }`}
              aria-current={isExploreActive ? 'page' : undefined}
            >
              Explore services
            </button>
            <button
              type="button"
              onClick={() => handleNav('how-it-works')}
              className={`font-label text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isHowItWorksActive ? 'text-light-on-success-container' : 'text-navy hover:text-primary'
              }`}
              aria-current={isHowItWorksActive ? 'page' : undefined}
            >
              How it works
            </button>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            {page === 'my-applications' ? (
              <button
                type="button"
                onClick={() => handleNav('state')}
                className="inline-flex items-center justify-center gap-2 rounded border border-light-outline bg-light-surface px-4 py-2 text-navy transition-colors hover:bg-light-surface-container focus-visible:outline-2 focus-visible:outline-primary whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="font-label text-[14px] font-semibold">New application</span>
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleNav('my-applications')}
                className="inline-flex items-center justify-center gap-2 rounded border border-light-outline bg-light-surface px-4 py-2 text-navy transition-colors hover:bg-light-surface-container focus-visible:outline-2 focus-visible:outline-primary whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="font-label text-[14px] font-semibold">My application</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded border border-light-outline text-navy hover:bg-light-surface-container"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-light-outline-variant bg-light-surface px-6 py-4 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={`text-left py-2 font-label text-[14px] font-semibold ${
                isHomeActive ? 'text-light-on-success-container' : 'text-navy'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNav('explore')}
              className={`text-left py-2 font-label text-[14px] font-semibold ${
                isExploreActive ? 'text-light-on-success-container' : 'text-navy'
              }`}
            >
              Explore services
            </button>
            <button
              type="button"
              onClick={() => handleNav('how-it-works')}
              className={`text-left py-2 font-label text-[14px] font-semibold ${
                isHowItWorksActive ? 'text-light-on-success-container' : 'text-navy'
              }`}
            >
              How it works
            </button>
          </div>
        )}
      </header>

      {children}

      {/* Shared Footer */}
      <footer className="no-print border-t border-light-outline-variant bg-light-surface py-10">
        <div className="mx-auto flex max-w-[1200px] flex-col md:flex-row items-start md:items-center justify-between gap-6 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-navy text-white shrink-0">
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
              <p className="font-title text-[16px] font-semibold text-navy">
                Seva<span className="text-light-on-success-container">Path</span>
              </p>
              <p className="font-body text-[13px] text-grey">
                One Platform. Every Citizen. The Right Way to Apply.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 font-body text-[13px] text-grey">
            <button
              type="button"
              onClick={() => handleNav('explore')}
              className="hover:text-navy transition-colors cursor-pointer"
            >
              Explore services
            </button>
            <button
              type="button"
              onClick={() => handleNav('state')}
              className="hover:text-navy transition-colors cursor-pointer"
            >
              States &amp; UTs
            </button>
            <button
              type="button"
              onClick={() => handleNav('how-it-works')}
              className="hover:text-navy transition-colors cursor-pointer"
            >
              How it works
            </button>
            <span>Privacy-first · Data stays in your browser</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
