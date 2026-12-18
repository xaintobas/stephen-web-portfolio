import { useState } from 'react';
import { ArrowRight, Menu, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_INFO } from '@/src/data/studioData.js';

const NAV_ITEMS = [
  { label: 'Home', route: { page: 'home' }, pageKey: 'home' },
  { label: 'About Me', route: { page: 'about' }, pageKey: 'about' },
  { label: 'Portfolio', route: { page: 'portfolio' }, pageKey: 'portfolio' },
  { label: 'Services', route: { page: 'services' }, pageKey: 'services' },
  { label: 'Contact', route: { page: 'contact' }, pageKey: 'contact' },
];

export function Layout({ currentRoute, onNavigate, children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isNavActive = (pageKey) => {
    if (pageKey === 'portfolio' && currentRoute.page === 'project') return true;
    return currentRoute.page === pageKey;
  };

  const handleNavClick = (route) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  const whatsappDirectUrl = buildWhatsAppUrl(
    'Hi Stephen, I visited your website and would like to enquire about getting a website for my business.'
  );

  const routeKey =
    currentRoute.page === 'project'
      ? `project-${currentRoute.slug}`
      : currentRoute.page;

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md md:sticky md:top-0">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-5 py-3.5 sm:px-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick({ page: 'home' })}
            className="shrink-0 whitespace-nowrap font-display text-xl font-bold tracking-tight text-slate-950 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
          >
            {STUDIO_INFO.brandName}
          </button>

          {/* Zone 2: 5 concise single-line text navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item.pageKey);
              return (
                <button
                  key={item.pageKey}
                  type="button"
                  onClick={() => handleNavClick(item.route)}
                  className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 ${
                    active ? 'text-slate-950' : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#0F766E]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => handleNavClick({ page: 'start-project' })}
              className="group hidden shrink-0 whitespace-nowrap rounded-lg bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#115E59] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 md:inline-flex md:items-center md:gap-1.5"
            >
              <span>Start a Project</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-900 md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-5 py-4 md:hidden">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const active = isNavActive(item.pageKey);
                return (
                  <button
                    key={item.pageKey}
                    type="button"
                    onClick={() => handleNavClick(item.route)}
                    className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-left text-base font-medium transition-colors ${
                      active
                        ? 'bg-slate-100 text-slate-950'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-slate-950'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="text-xs font-medium text-[#0F766E]">Active</span>}
                  </button>
                );
              })}
              <div className="mt-3 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => handleNavClick({ page: 'start-project' })}
                  className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  Start a Project
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content with smooth page entrance animation */}
      <main key={routeKey} className="animate-page-enter flex-1">
        {children}
      </main>

      {/* Scalloped Deep Midnight Footer */}
      <div className="mt-12">
        <div aria-hidden="true" className="w-full overflow-hidden leading-none">
          <svg
            viewBox="0 0 1440 44"
            preserveAspectRatio="none"
            className="block h-7 w-full text-[#0F172A] sm:h-10"
          >
            <path
              fill="currentColor"
              d="M0,44 L0,22 Q45,0 90,22 T180,22 T270,22 T360,22 T450,22 T540,22 T630,22 T720,22 T810,22 T900,22 T990,22 T1080,22 T1170,22 T1260,22 T1350,22 T1440,22 L1440,44 Z"
            />
          </svg>
        </div>

        <footer className="bg-[#0F172A] text-slate-200">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
              <div className="md:col-span-3">
                <h3 className="text-sm font-semibold text-white">Helpful Links</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                  <li>
                    <button
                      type="button"
                      onClick={() => handleNavClick({ page: 'home' })}
                      className="transition-colors hover:text-teal-300"
                    >
                      Home
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleNavClick({ page: 'about' })}
                      className="transition-colors hover:text-teal-300"
                    >
                      About Me
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleNavClick({ page: 'portfolio' })}
                      className="transition-colors hover:text-teal-300"
                    >
                      Visit Portfolio
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleNavClick({ page: 'services' })}
                      className="transition-colors hover:text-teal-300"
                    >
                      My Services
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleNavClick({ page: 'contact' })}
                      className="transition-colors hover:text-teal-300"
                    >
                      Contact
                    </button>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col items-start md:col-span-5 md:items-center md:text-center">
                <button
                  type="button"
                  onClick={() => handleNavClick({ page: 'home' })}
                  className="font-display text-3xl font-bold tracking-tight text-white"
                >
                  {STUDIO_INFO.brandName}
                </button>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-300">
                  Turning Facebook, Instagram, WhatsApp, and TikTok businesses into mobile-friendly
                  websites with WhatsApp ordering, online payments, and Google visibility.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#0D9488] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F766E]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleNavClick({ page: 'start-project' })}
                    className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    Start a Project
                  </button>
                </div>
              </div>

              <div className="md:col-span-4 md:text-right">
                <h3 className="text-sm font-semibold text-white">Included in Every Build</h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  Mobile-friendly website · Up to 5 business emails · 1-year domain &amp; hosting in
                  your name · WhatsApp buttons · Contact form · Payment gateway · Google Business
                  Profile · Launch guide · 1-year support.
                </p>
                <p className="mt-4 text-sm text-slate-300">
                  <a
                    href={`mailto:${STUDIO_INFO.email}`}
                    className="font-medium text-white underline decoration-white/30 underline-offset-4 hover:decoration-teal-300"
                  >
                    {STUDIO_INFO.email}
                  </a>
                </p>
              </div>
            </div>

            <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
              <p>© {new Date().getFullYear()} {STUDIO_INFO.fullName}. All rights reserved.</p>
              <p>Built for social media sellers, consultants, and growing brands.</p>
            </div>
          </div>
        </footer>
      </div>

      {/* Compact WhatsApp Order/Enquiry Button present on every page (<15% mobile height) */}
      <a
        href={whatsappDirectUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Order or Enquiry"
        className="fixed bottom-4 right-4 z-50 inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-[#0F766E] px-4 text-sm font-semibold text-white shadow-lg transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#115E59] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
      >
        <MessageCircle className="h-4 w-4 shrink-0" />
        <span>WhatsApp Enquiry</span>
      </a>
    </div>
  );
}
