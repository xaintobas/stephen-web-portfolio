import { useState } from "react";
import { Check, CheckCircle2, MessageCircle } from "lucide-react";
import {
  buildWhatsAppUrl,
  NINE_DELIVERABLES,
  STUDIO_INFO,
} from "../data/studioData.js";

const PROJECT_TYPES = [
  "Service Websites",
  "E-commerce & Orders",
  "Website Revamp",
  "Google Visibility",
];

export function StartProjectPage({ presetType }) {
  const [projectType, setProjectType] = useState(
    presetType && PROJECT_TYPES.includes(presetType)
      ? presetType
      : "Service Websites",
  );
  const [needsPayments, setNeedsPayments] = useState(true);
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!firstName.trim() || !businessName.trim()) {
      setError("Please enter your name and business name.");
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setSubmitted(true);
  };

  const whatsappUrl = buildWhatsAppUrl(
    [
      `Hi Stephen, I'd like to start a website project.`,
      `Name: ${firstName || "-"}`,
      `Business: ${businessName || "-"}`,
      `Type: ${projectType}`,
      `Online payments: ${needsPayments ? "Yes" : "No (enquiries only)"}`,
      `Email: ${email || "-"} | Phone: ${phone || "-"}`,
      notes ? `Details: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n"),
  );

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Portrait + Compact 9 Free Deliverables */}
        <aside className="space-y-6 lg:col-span-5">
          <div className="card-shadow overflow-hidden rounded-2xl border-2 border-[#0F172A] bg-gradient-to-b from-slate-100 to-white">
            <img
              src={STUDIO_INFO.profileImage}
              alt="Stephen Obayuwana"
              referrerPolicy="no-referrer"
              className="aspect-[4/4.2] w-full object-cover object-top"
            />
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
              Included Free With Every Site
            </p>
            <ul className="mt-3 grid grid-cols-1 gap-2 text-xs font-medium text-slate-700 sm:grid-cols-2 lg:grid-cols-1">
              {NINE_DELIVERABLES.map((item) => (
                <li key={item.number} className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#0F766E]" />
                  <span>{item.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Right: Clean Project Form */}
        <div className="lg:col-span-7">
          <p className="font-display text-2xl font-bold italic text-[#0F766E]">
            Start a Project
          </p>
          <h1 className="mt-1 font-display text-[clamp(2.2rem,4vw,3.2rem)] font-bold italic leading-tight text-slate-950">
            Let’s Build Your Website
          </h1>

          {submitted ? (
            <div className="mt-6 rounded-2xl border border-teal-200 bg-teal-50/70 p-7">
              <CheckCircle2 className="h-8 w-8 text-[#0F766E]" />
              <h2 className="mt-3 font-display text-2xl font-bold italic text-slate-950">
                Brief Ready, {firstName}!
              </h2>
              <p className="mt-1.5 text-sm text-slate-700">
                Received for{" "}
                <span className="font-semibold">{businessName}</span>. Tap below
                to send it directly on WhatsApp for the fastest response.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0F766E] px-5 text-sm font-semibold text-white hover:bg-[#115E59]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>Send on WhatsApp Now</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                >
                  Edit Brief
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div>
                <p className="text-sm font-medium text-slate-700">
                  What kind of website do you need?
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2.5">
                  {PROJECT_TYPES.map((type) => {
                    const active = projectType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setProjectType(type)}
                        className={`min-h-[40px] rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? "border-[#0F766E] bg-teal-50 text-[#0F766E]"
                            : "border-slate-300 bg-white text-slate-700 hover:border-slate-400"
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-slate-700">
                  Need online card payments?
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => setNeedsPayments(true)}
                    className={`min-h-[40px] rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                      needsPayments
                        ? "border-[#0F766E] bg-teal-50 text-[#0F766E]"
                        : "border-slate-300 bg-white text-slate-700"
                    }`}
                  >
                    Yes — Payments + Enquiries
                  </button>
                  <button
                    type="button"
                    onClick={() => setNeedsPayments(false)}
                    className={`min-h-[40px] rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                      !needsPayments
                        ? "border-[#0F766E] bg-teal-50 text-[#0F766E]"
                        : "border-slate-300 bg-white text-slate-700"
                    }`}
                  >
                    No — Enquiries Only
                  </button>
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
                >
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="sp-first"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="sp-first"
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="John Doe"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#0F766E] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="sp-biz"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Business Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="sp-biz"
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Acme Studio"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#0F766E] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="sp-email"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="sp-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#0F766E] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="sp-phone"
                    className="block text-sm font-medium text-slate-800"
                  >
                    WhatsApp / Phone
                  </label>
                  <input
                    id="sp-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+234 800 000 0000"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#0F766E] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="sp-notes"
                  className="block text-sm font-medium text-slate-800"
                >
                  Website Project Details
                </label>
                <textarea
                  id="sp-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share what your business offers, your goal, or preferred domain name..."
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#0F766E] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-full bg-[#0F766E] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#115E59]"
                >
                  Submit Project Brief
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#0F766E]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
