"use client";

import { useState } from "react";
import { Mail } from "lucide-react";

interface SplashOverlayProps {
  onOpen: () => void;
}

export default function SplashOverlay({ onOpen }: SplashOverlayProps) {
  const [hidden, setHidden] = useState(false);

  const handleOpen = () => {
    setHidden(true);
    onOpen();
  };

  return (
    <div
      className={`splash-overlay${hidden ? " is-hidden" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding invitation"
    >
      <div className="splash-card">
        <p className="font-arabic text-xl leading-relaxed text-gold-bright sm:text-2xl">
          بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
        </p>

        <div className="mx-auto mt-6 flex max-w-[200px] items-center justify-center gap-3">
          <span className="h-px flex-1 bg-gold/40" />
          <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
          <span className="h-px flex-1 bg-gold/40" />
        </div>

        <h1 className="mt-6 font-script text-5xl leading-[1.15] text-gold-bright text-glow sm:text-6xl">
          Shahana
          <span className="mx-2 block font-serif text-xl italic text-gold-soft sm:mx-3 sm:inline sm:text-2xl">
            &amp;
          </span>
          Rashid
        </h1>

        <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.35em] text-gold-soft">
          Wedding Invitation
        </p>

        <button
          type="button"
          onClick={handleOpen}
          className="splash-open-btn mt-9 px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em]"
        >
          <Mail className="h-4 w-4" strokeWidth={2} />
          Open Invitation
        </button>
      </div>
    </div>
  );
}
