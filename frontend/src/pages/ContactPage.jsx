import { useState } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, STUDIO_INFO } from "../data/studioData.js";

const NEED_OPTIONS = [
  "Need a Website",
  "Google Visibility",
  "Website Revamp",
  "Ask a Question",
];

export function ContactPage() {
  const [selectedNeed, setSelectedNeed] = useState("Need a Website");
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!firstName.trim()) {
      setError("Please enter your first name.");
      return;
    }
    setSubmitted(true);
  };

  const whatsappUrl = buildWhatsAppUrl(
    `Hi Stephen, I'm ${firstName || "[Name]"} ${lastName}. I'm reaching out about: ${selectedNeed}. Email: ${email || "-"} Phone: ${phone || "-"}. ${notes ? `Details: ${notes}` : ""}`,
  );

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Clean Bordered Portrait */}
        <div className="lg:col-span-5">
          <div className="card-shadow overflow-hidden rounded-2xl border-2 border-[#0F172A] bg-gradient-to-b from-slate-100 to-white">
            <img
              src={STUDIO_INFO.profileImage}
              alt="Stephen Obayuwana"
              referrerPolicy="no-referrer"
              className="aspect-[4/4.6] w-full object-cover object-top"
            />
          </div>
          <p className="mt-4 text-center text-xs text-slate-500">
            Prefer direct email?{" "}
            <a
              href={`mailto:${STUDIO_INFO.email}`}
              className="font-semibold text-slate-800 underline underline-offset-4 hover:text-[#0F766E]"
            >
              {STUDIO_INFO.email}
            </a>
          </p>
        </div>

        {/* Right: Simple Contact Form */}
        <div className="lg:col-span-7">
          <p className="font-display text-2xl font-bold italic text-[#0F766E]">
            Hi, Welcome...
          </p>
          <h1 className="mt-1 font-display text-[clamp(2.2rem,4vw,3.2rem)] font-bold italic leading-tight text-slate-950">
            What do you need?
          </h1>

          {submitted ? (
            <div className="mt-6 rounded-2xl border border-teal-200 bg-teal-50/70 p-7">
              <CheckCircle2 className="h-8 w-8 text-[#0F766E]" />
              <h2 className="mt-3 font-display text-2xl font-bold italic text-slate-950">
                Got it, {firstName}!
              </h2>
              <p className="mt-1.5 text-sm text-slate-700">
                I’ll reply to {email} shortly—or tap below to chat right away on
                WhatsApp.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0F766E] px-5 text-sm font-semibold text-white hover:bg-[#115E59]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>Open on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                >
                  Send Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-5">
              <div>
                <p className="text-sm text-slate-600">
                  Please select one option:
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {NEED_OPTIONS.map((option) => {
                    const active = selectedNeed === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setSelectedNeed(option)}
                        className={`min-h-[40px] rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? "border-[#0F766E] bg-teal-50 text-[#0F766E]"
                            : "border-slate-300 bg-white text-slate-700 hover:border-slate-400"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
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

              <div>
                <label
                  htmlFor="c-email"
                  className="block text-sm font-medium text-slate-800"
                >
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  id="c-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#0F766E] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="c-first"
                    className="block text-sm font-medium text-slate-800"
                  >
                    First Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="c-first"
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="John"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#0F766E] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="c-last"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Last Name
                  </label>
                  <input
                    id="c-last"
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Doe"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#0F766E] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="c-phone"
                  className="block text-sm font-medium text-slate-800"
                >
                  Phone / WhatsApp Number
                </label>
                <input
                  id="c-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+234 800 000 0000"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#0F766E] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="c-notes"
                  className="block text-sm font-medium text-slate-800"
                >
                  Project Details
                </label>
                <textarea
                  id="c-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell me briefly about your business and goals..."
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#0F766E] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-full bg-[#0F766E] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#115E59]"
                >
                  Send Message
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
