import { useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { STUDIO_INFO } from "../data/studioData.js";

export function VideoTestimonial({ onNavigate }) {
  const iframeRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const embedUrl = `https://player.vimeo.com/video/${STUDIO_INFO.testimonialVimeoId}?controls=0&title=0&byline=0&portrait=0&badge=0&pip=0&vimeo_logo=0&dnt=1&api=1`;

  const sendVimeoCommand = (method, value) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    const payload = value !== undefined ? { method, value } : { method };
    win.postMessage(JSON.stringify(payload), "https://player.vimeo.com");
  };

  const togglePlay = () => {
    if (isPlaying) {
      sendVimeoCommand("pause");
      setIsPlaying(false);
    } else {
      if (!hasStarted) {
        sendVimeoCommand("setVolume", isMuted ? 0 : 1);
      }
      sendVimeoCommand("play");
      setIsPlaying(true);
      setHasStarted(true);
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    sendVimeoCommand("setVolume", nextMuted ? 0 : 1);
  };

  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#0F766E]">
            <Play className="h-3 w-3 fill-current" />
            <span>Video Testimonial</span>
          </span>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-bold italic leading-[1.08] tracking-tight text-slate-950">
            Hear It From a Client.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Watch real feedback on working together from first chat to live,
            high-converting website.
          </p>

          {onNavigate && (
            <div className="mt-6">
              <button
                type="button"
                onClick={() => onNavigate({ page: "start-project" })}
                className="inline-flex min-h-[44px] items-center rounded-full bg-[#0F766E] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#115E59]"
              >
                Start Your Website
              </button>
            </div>
          )}
        </div>

        <div className="lg:col-span-7">
          <div
            onContextMenu={(e) => e.preventDefault()}
            className="card-shadow group relative overflow-hidden rounded-2xl border-2 border-[#0F172A] bg-slate-950 select-none"
          >
            <div className="relative aspect-video w-full">
              <iframe
                ref={iframeRef}
                src={embedUrl}
                title="Client video testimonial for Stephen"
                allow="autoplay; encrypted-media"
                loading="lazy"
                className="pointer-events-none absolute inset-0 h-full w-full border-0"
              />

              {/* Interaction shield: blocks right-click/direct Vimeo links while allowing simple play/pause */}
              <div
                role="button"
                tabIndex={0}
                aria-label={
                  isPlaying
                    ? "Pause video testimonial"
                    : "Play video testimonial"
                }
                onClick={togglePlay}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    togglePlay();
                  }
                }}
                className={`absolute inset-0 z-10 flex cursor-pointer items-center justify-center transition-colors duration-200 ${
                  hasStarted && isPlaying ? "bg-transparent" : "bg-slate-950/35"
                }`}
              >
                {(!hasStarted || !isPlaying) && (
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0F766E] text-white shadow-xl ring-4 ring-white/25 transition-transform duration-200 group-hover:scale-105">
                    <Play className="ml-0.5 h-7 w-7 fill-current" />
                  </span>
                )}

                {hasStarted && (
                  <div className="absolute bottom-3 right-3 flex items-center gap-2 opacity-90 transition-opacity group-hover:opacity-100">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        togglePlay();
                      }}
                      aria-label={isPlaying ? "Pause video" : "Play video"}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/75 text-white backdrop-blur-sm transition-colors hover:bg-[#0F766E]"
                    >
                      {isPlaying ? (
                        <Pause className="h-4 w-4" />
                      ) : (
                        <Play className="ml-0.5 h-4 w-4 fill-current" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? "Unmute video" : "Mute video"}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/75 text-white backdrop-blur-sm transition-colors hover:bg-[#0F766E]"
                    >
                      {isMuted ? (
                        <VolumeX className="h-4 w-4" />
                      ) : (
                        <Volume2 className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
