import { useState } from 'react';
import { CheckCircle2, Mail, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_INFO } from '@/src/data/studioData.js';

export function ContactPage({ onNavigate }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [channel, setChannel] = useState('Instagram');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!message.trim()) {
      setError('Please share a brief note about your business or question.');
      return;
    }

    setSubmitted(true);
  };

  const quickWhatsAppUrl = buildWhatsAppUrl(
    `Hi Stephen, my name is ${name || '[Your Name]'}. I currently sell via ${channel} and would like to enquire about a website.`
  );

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left Column: Direct Contact Info & WhatsApp */}
        <div className="lg:col-span-5">
          <p className="text-sm font-medium text-[#0F766E]">Contact</p>
          <h1 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.1] tracking-tight text-slate-950">
            Let’s Talk About Your Business Website
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Whether you already know what you want or just want honest advice on moving from
            Facebook, Instagram, WhatsApp, or TikTok to a website, send a quick message.
          </p>

          <div className="mt-8 space-y-5 border-t border-slate-200 pt-7">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-950">
                <MessageCircle className="h-4 w-4 text-[#0F766E]" />
                <span>Fastest Reply: WhatsApp</span>
              </div>
              <p className="mt-1.5 text-sm text-slate-600">
                Send a message directly to my WhatsApp ({STUDIO_INFO.whatsappDisplay}). I typically
                reply within a few hours.
              </p>
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#115E59]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>Message on WhatsApp</span>
              </a>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-950">
                <Mail className="h-4 w-4 text-[#0F766E]" />
                <span>Direct Email</span>
              </div>
              <p className="mt-1.5 text-sm text-slate-600">
                Prefer email? Write to{' '}
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="font-medium text-slate-950 underline decoration-slate-300 underline-offset-4"
                >
                  {STUDIO_INFO.email}
                </a>
                .
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Validated Website Contact Form */}
        <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-9 lg:col-span-7">
          {submitted ? (
            <div className="py-8">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-teal-50 text-[#0F766E]">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-slate-950">
                Enquiry Received, {name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Thanks for reaching out. I’ve logged your message from {email} and will reply
                shortly. Want to jump straight to chat? Send the same note on WhatsApp below.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(
                    `Hi Stephen, I just sent a contact message (${name} / ${email}). Channel: ${channel}. Note: ${message}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>Also Send on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setWhatsapp('');
                    setMessage('');
                  }}
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                >
                  Send Another Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-950">
                  Send a Website Enquiry
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Looking to share full project details instead?{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'start-project' })}
                    className="font-semibold text-[#0F766E] underline underline-offset-4"
                  >
                    Use the Start a Project planner
                  </button>
                  .
                </p>
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
                >
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-slate-900">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Amara Okafor"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-slate-900">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-whatsapp"
                    className="block text-sm font-medium text-slate-900"
                  >
                    WhatsApp / Phone Number (Optional)
                  </label>
                  <input
                    id="contact-whatsapp"
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="+44 7700 000000"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-channel"
                    className="block text-sm font-medium text-slate-900"
                  >
                    Where Do You Currently Sell?
                  </label>
                  <select
                    id="contact-channel"
                    value={channel}
                    onChange={(e) => setChannel(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#0F766E] focus:outline-none"
                  >
                    <option value="Instagram">Instagram</option>
                    <option value="Facebook">Facebook</option>
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="TikTok">TikTok</option>
                    <option value="Multiple Social Platforms">Multiple Social Platforms</option>
                    <option value="Offline / Starting Fresh">Offline / Starting Fresh</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-slate-900">
                  How Can I Help?
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me what products or services you offer and any social media link you'd like me to look at..."
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#115E59]"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
