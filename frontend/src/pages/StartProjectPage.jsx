import { useState } from 'react';
import { Check, CheckCircle2, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, NINE_DELIVERABLES } from '@/src/data/studioData.js';

const BUSINESS_TYPES = [
  'Product Sellers',
  'Consultants & Services',
  'Food & Hospitality',
  'Personal Brand / Creator',
];

const SOCIAL_CHANNELS = ['Instagram', 'Facebook', 'WhatsApp', 'TikTok'];

export function StartProjectPage({ presetType }) {
  const [businessType, setBusinessType] = useState(
    presetType && BUSINESS_TYPES.includes(presetType)
      ? presetType
      : 'Product Sellers'
  );
  const [selectedChannels, setSelectedChannels] = useState(['Instagram', 'WhatsApp']);
  const [needsPaymentGateway, setNeedsPaymentGateway] = useState(true);
  const [businessName, setBusinessName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [socialHandle, setSocialHandle] = useState('');
  const [goalNote, setGoalNote] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleChannel = (channel) => {
    setSelectedChannels((prev) =>
      prev.includes(channel) ? prev.filter((c) => c !== channel) : [...prev, channel]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!ownerName.trim() || !businessName.trim()) {
      setError('Please enter your name and your business name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!whatsappNumber.trim()) {
      setError('Please enter your WhatsApp phone number so Stephen can reach you quickly.');
      return;
    }

    setSubmitted(true);
  };

  const formattedBriefWhatsApp = buildWhatsAppUrl(
    [
      `Hi Stephen, I'd like to start a website project.`,
      `Name: ${ownerName || '-'}`,
      `Business: ${businessName || '-'} (${businessType})`,
      `Currently selling on: ${selectedChannels.join(', ') || 'Social Media'}`,
      `Social link/handle: ${socialHandle || 'N/A'}`,
      `Online payment gateway needed: ${needsPaymentGateway ? 'Yes' : 'No (WhatsApp & contact enquiries only)'}`,
      `Email: ${email || '-'} | WhatsApp: ${whatsappNumber || '-'}`,
      goalNote ? `Notes: ${goalNote}` : '',
    ]
      .filter(Boolean)
      .join('\n')
  );

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="max-w-3xl">
        <p className="text-sm font-medium text-[#0F766E]">Start a Project</p>
        <h1 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.1] tracking-tight text-slate-950">
          Tell Me About Your Business &amp; Social Channels
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Complete this short project brief so I can review your current Facebook, Instagram,
          WhatsApp, or TikTok presence and prepare a clear launch plan for your website.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Intake Form */}
        <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-9 lg:col-span-8">
          {submitted ? (
            <div className="py-6">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-teal-50 text-[#0F766E]">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-slate-950">
                Project Brief Ready for {businessName}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Thank you, {ownerName}. I have received your project outline for{' '}
                <span className="font-semibold text-slate-900">{businessName}</span> and will
                follow up via {email} and WhatsApp ({whatsappNumber}). You can also send your
                formatted brief directly to my WhatsApp right now for an immediate response.
              </p>

              <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700">
                <p className="font-semibold text-slate-950">Summary Submitted</p>
                <p className="mt-2">
                  Category: {businessType} · Channels: {selectedChannels.join(', ') || 'None selected'}
                </p>
                <p className="mt-1">
                  Payment Gateway: {needsPaymentGateway ? 'Included' : 'Not needed yet'}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={formattedBriefWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>Send Brief on WhatsApp Now</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                >
                  Edit Brief
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-7">
              {error && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
                >
                  {error}
                </div>
              )}

              {/* Step 1: Business Category */}
              <div>
                <label className="block text-sm font-semibold text-slate-950">
                  1. What type of business do you run?
                </label>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {BUSINESS_TYPES.map((type) => {
                    const selected = businessType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setBusinessType(type)}
                        className={`flex min-h-[44px] items-center justify-between rounded-lg border px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                          selected
                            ? 'border-[#0F766E] bg-teal-50/70 text-slate-950'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <span>{type}</span>
                        {selected && <Check className="h-4 w-4 shrink-0 text-[#0F766E]" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Current Social Channels */}
              <div>
                <label className="block text-sm font-semibold text-slate-950">
                  2. Where do you currently get customers?
                </label>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {SOCIAL_CHANNELS.map((channel) => {
                    const active = selectedChannels.includes(channel);
                    return (
                      <button
                        key={channel}
                        type="button"
                        onClick={() => toggleChannel(channel)}
                        className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                          active
                            ? 'border-[#0F766E] bg-teal-50/70 text-slate-950'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {active && <Check className="h-3.5 w-3.5 text-[#0F766E]" />}
                        <span>{channel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Payment Gateway Toggle */}
              <div>
                <label className="block text-sm font-semibold text-slate-950">
                  3. Do you sell products that need online card / payment gateway checkout?
                </label>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setNeedsPaymentGateway(true)}
                    className={`min-h-[44px] rounded-lg border px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                      needsPaymentGateway
                        ? 'border-[#0F766E] bg-teal-50/70 text-slate-950'
                        : 'border-slate-200 bg-slate-50 text-slate-700'
                    }`}
                  >
                    Yes — Include payment gateway + WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={() => setNeedsPaymentGateway(false)}
                    className={`min-h-[44px] rounded-lg border px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                      !needsPaymentGateway
                        ? 'border-[#0F766E] bg-teal-50/70 text-slate-950'
                        : 'border-slate-200 bg-slate-50 text-slate-700'
                    }`}
                  >
                    No — WhatsApp &amp; contact form enquiries only
                  </button>
                </div>
              </div>

              {/* Step 4: Details */}
              <div className="space-y-4 border-t border-slate-200 pt-6">
                <p className="text-sm font-semibold text-slate-950">4. Your Details</p>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="sp-owner" className="block text-sm font-medium text-slate-800">
                      Your Name
                    </label>
                    <input
                      id="sp-owner"
                      type="text"
                      required
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      placeholder="Full name"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#0F766E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="sp-business"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Business / Brand Name
                    </label>
                    <input
                      id="sp-business"
                      type="text"
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="e.g. Lumière Botanicals"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#0F766E] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="sp-email" className="block text-sm font-medium text-slate-800">
                      Email Address
                    </label>
                    <input
                      id="sp-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#0F766E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="sp-whatsapp"
                      className="block text-sm font-medium text-slate-800"
                    >
                      WhatsApp Number
                    </label>
                    <input
                      id="sp-whatsapp"
                      type="tel"
                      required
                      value={whatsappNumber}
                      onChange={(e) => setWhatsappNumber(e.target.value)}
                      placeholder="+44 7700 000000"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#0F766E] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="sp-handle" className="block text-sm font-medium text-slate-800">
                    Instagram / Facebook / TikTok Link or Handle (Optional)
                  </label>
                  <input
                    id="sp-handle"
                    type="text"
                    value={socialHandle}
                    onChange={(e) => setSocialHandle(e.target.value)}
                    placeholder="@yourbusiness or link"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#0F766E] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="sp-notes" className="block text-sm font-medium text-slate-800">
                    What do you sell &amp; what domain name do you have in mind?
                  </label>
                  <textarea
                    id="sp-notes"
                    rows={3}
                    value={goalNote}
                    onChange={(e) => setGoalNote(e.target.value)}
                    placeholder="Briefly describe your products or services and preferred website name..."
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#0F766E] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-lg bg-[#0F766E] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#115E59]"
                >
                  Submit Project Brief
                </button>
                <a
                  href={formattedBriefWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#0F766E]" />
                  <span>Send Directly via WhatsApp</span>
                </a>
              </div>
            </form>
          )}
        </div>

        {/* Included Checklist Sidebar */}
        <aside className="lg:col-span-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-xs font-medium text-[#0F766E]">Included Free With Your Build</p>
            <h2 className="mt-1.5 font-display text-lg font-bold text-slate-950">
              Everything You Receive
            </h2>
            <ul className="mt-4 space-y-3 border-t border-slate-100 pt-4 text-sm text-slate-700">
              {NINE_DELIVERABLES.map((item) => (
                <li key={item.number} className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-medium text-[#0F766E] tabular-nums">
                    {item.number}
                  </span>
                  <span>{item.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
