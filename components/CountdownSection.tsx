"use client";

import { useEffect, useState } from "react";
import SectionHeading from "./SectionHeading";

// Target: September 6, 2026, local time
const WEDDING_DATE = new Date("2026-09-06T00:00:00");

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(): TimeLeft {
  const diff = Math.max(0, WEDDING_DATE.getTime() - Date.now());

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const pad = (n: number) => n.toString().padStart(2, "0");

export default function CountdownSection() {
  // Start as null so the server-rendered markup and the first client
  // render match; the real countdown fills in immediately after mount.
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(getTimeLeft());
    const interval = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(interval);
  }, []);

  const display = timeLeft ?? { days: 0, hours: 0, minutes: 0, seconds: 0 };

  const units: { label: string; value: number }[] = [
    { label: "Days", value: display.days },
    { label: "Hours", value: display.hours },
    { label: "Minutes", value: display.minutes },
    { label: "Seconds", value: display.seconds },
  ];

  return (
    <section className="relative px-4 py-14 sm:py-20">
      <SectionHeading eyebrow='Until We Say "Qubool"' title="Counting Down" />

      <div className="mx-auto flex max-w-md flex-wrap justify-center gap-3 sm:max-w-xl sm:gap-4">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="ornate-frame relative flex w-[70px] flex-col items-center justify-center py-4 sm:w-24 sm:py-6"
          >
            <span className="corner-tr" />
            <span className="corner-bl" />
            <span className="font-serif text-3xl font-semibold text-gold-bright sm:text-4xl">
              {pad(unit.value)}
            </span>
            <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.25em] text-gold-soft sm:text-[10px]">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
