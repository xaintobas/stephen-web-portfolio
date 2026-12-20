import { useState } from "react";
import { ArrowRight, Globe, Mail, Menu, MessageCircle, X } from "lucide-react";
import { buildWhatsAppUrl, STUDIO_INFO } from "../data/studioData.js";

const NAV_ITEMS = [
  { label: "Home", route: { page: "home" }, pageKey: "home" },
  { label: "About Me", route: { page: "about" }, pageKey: "about" },
  { label: "Portfolio", route: { page: "portfolio" }, pageKey: "portfolio" },
  { label: "Services", route: { page: "services" }, pageKey: "services" },
  { label: "Contact", route: { page: "contact" }, pageKey: "contact" },
];

export function Layout({ currentRoute, onNavigate, children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isNavActive = (pageKey) => {
    if (pageKey === "portfolio" && currentRoute.page === "project") return true;
    return currentRoute.page === pageKey;
  };

  const handleNavClick = (route) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  const whatsappDirectUrl = buildWhatsAppUrl(
    "Hi Stephen, I visited your website and would like to enquire about building a high-converting website.",
  );

  const routeKey =
    currentRoute.page === "project"
      ? `project-${currentRoute.slug}`
      : currentRoute.page;

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Crisp Sticky Navbar */}
      <header className="z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md md:sticky md:top-0">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-5 py-3.5 sm:px-8">
          <button
            type="button"
            onClick={() => handleNavClick({ page: "home" })}
            className="shrink-0 whitespace-nowrap font-display text-2xl font-bold italic tracking-tight text-slate-950 transition-opacity hover:opacity-80"
          >
            {STUDIO_INFO.brandName}
            <span className="text-[#0F766E]">.</span>
          </button>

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
                  className={`relative shrink-0 whitespace-nowrap py-1 text-sm transition-colors ${
                    active
                      ? "font-bold text-slate-950"
                      : "font-medium text-slate-600 hover:text-slate-950"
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

          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => handleNavClick({ page: "start-project" })}
              className="group hidden shrink-0 whitespace-nowrap rounded-full bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#115E59] md:inline-flex md:items-center md:gap-2"
            >
              <span>Start a Project</span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#0F766E] transition-transform duration-150 group-hover:translate-x-0.5">
                <ArrowRight className="h-3 w-3" />
              </span>
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-900 md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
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
                        ? "bg-teal-50 text-[#0F766E] font-semibold"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <span>{item.label}</span>
                  </button>
                );
              })}
              <div className="mt-3 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => handleNavClick({ page: "start-project" })}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main key={routeKey} className="animate-page-enter flex-1">
        {children}
      </main>

      {/* Scalloped Deep Slate Footer */}
      <div className="mt-8">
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
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
              <div className="md:col-span-4">
                <h3 className="font-display text-base font-bold italic text-white">
                  Helpful Links
                </h3>
                <ul className="mt-3 space-y-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                  <li>
                    <button
                      type="button"
                      onClick={() => handleNavClick({ page: "services" })}
                      className="transition-colors hover:text-teal-300"
                    >
                      My Services
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleNavClick({ page: "about" })}
                      className="transition-colors hover:text-teal-300"
                    >
                      About Me
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleNavClick({ page: "portfolio" })}
                      className="transition-colors hover:text-teal-300"
                    >
                      Visit Portfolio
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleNavClick({ page: "contact" })}
                      className="transition-colors hover:text-teal-300"
                    >
                      Contact Me
                    </button>
                  </li>
                </ul>
              </div>

              <div className="text-left md:col-span-4 md:text-center">
                <button
                  type="button"
                  onClick={() => handleNavClick({ page: "home" })}
                  className="font-display text-4xl font-bold italic tracking-tight text-white"
                >
                  {STUDIO_INFO.brandName}
                  <span className="text-teal-400">.</span>
                </button>
                <p className="mt-2 text-[11px] font-medium uppercase tracking-widest text-slate-400">
                  © {STUDIO_INFO.fullName}, {new Date().getFullYear()} · All
                  Rights Reserved
                </p>
              </div>

              <div className="flex items-center gap-3 md:col-span-4 md:justify-end">
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-[#0F766E]"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  aria-label="Email"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-[#0F766E]"
                >
                  <Mail className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => handleNavClick({ page: "portfolio" })}
                  aria-label="Portfolio"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-[#0F766E]"
                >
                  <Globe className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </footer>
      </div>

      {/* Persistent Compact WhatsApp Button */}
      <a
        href={whatsappDirectUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Enquiry"
        className="fixed bottom-4 right-4 z-50 inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full bg-[#0F766E] px-4 text-sm font-semibold text-white shadow-lg transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#115E59]"
      >
        <MessageCircle className="h-4 w-4 shrink-0" />
        <span>WhatsApp Enquiry</span>
      </a>
    </div>
  );
}
