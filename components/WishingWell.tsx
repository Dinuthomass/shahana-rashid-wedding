"use client";

import { useState } from "react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";

export default function WishingWell() {
  const [isPopping, setIsPopping] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);

  const handleOpen = () => {
    setHasOpened(true);
    if (isPopping) return;
    setIsPopping(true);
    window.setTimeout(() => setIsPopping(false), 550);
  };

  return (
    <section className="relative px-4 py-14 sm:py-20">
      <SectionHeading eyebrow="A Little Something" title="Wishing Well" />

      <div className="mx-auto flex max-w-sm flex-col items-center text-center">
        <button
          type="button"
          onClick={handleOpen}
          aria-label="Tap to open the gift"
          className="group relative flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold/60"
        >
          {/* soft gold burst behind the box, blooms on tap */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 -z-10 rounded-full bg-gold/25 blur-2xl transition-opacity duration-700 ease-out ${
              hasOpened ? "opacity-100" : "opacity-0"
            }`}
          />

          <span className="animate-gift-bounce block cursor-pointer">
            <Image
              src="/images/wedding-gift-box.png"
              alt="Emerald green and gold wedding gift box"
              width={240}
              height={240}
              priority={false}
              className={`gift-glow h-auto w-40 select-none transition-transform duration-500 ease-out group-hover:scale-[1.06] group-active:scale-95 sm:w-48 ${
                isPopping ? "scale-110" : "scale-100"
              }`}
            />
          </span>
        </button>

        {/* <p className="mt-6 text-xs font-medium uppercase tracking-[0.3em] text-gold-soft">
          Tap to open
        </p> */}
        <p className="mx-auto mt-3 max-w-xs text-sm italic leading-relaxed text-ivory/80 sm:text-base">
          Your presence would mean the world to us.
        </p>
      </div>
    </section>
  );
}
