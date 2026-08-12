"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import SplashOverlay from "./SplashOverlay";
import MusicButton, { type MusicButtonHandle } from "./MusicButton";

interface AppShellProps {
  children: ReactNode;
}

// Auto-scroll speed once the invitation opens, in pixels per second.
// Kept low and gentle so it reads as a slow reveal rather than a jump.
const AUTO_SCROLL_SPEED = 50;

export default function AppShell({ children }: AppShellProps) {
  const [opened, setOpened] = useState(false);
  const musicRef = useRef<MusicButtonHandle>(null);
  const autoScrollFrame = useRef<number | null>(null);

  const handleOpen = () => {
    setOpened(true);
    musicRef.current?.play();
  };

  useEffect(() => {
    if (!opened) return;

    const stopAutoScroll = () => {
      if (autoScrollFrame.current !== null) {
        cancelAnimationFrame(autoScrollFrame.current);
        autoScrollFrame.current = null;
      }
    };

    // Any sign of the visitor taking control — wheel, touch, drag, or
    // keyboard scrolling — cancels the auto-scroll for good so normal
    // scrolling always works.
    const cancelEvents: (keyof WindowEventMap)[] = [
      "wheel",
      "touchstart",
      "pointerdown",
      "keydown",
    ];
    cancelEvents.forEach((evt) =>
      window.addEventListener(evt, stopAutoScroll, { passive: true })
    );

    // CSS "scroll-behavior: smooth" (or any smooth-scroll set elsewhere)
    // fights a rAF-driven scrollBy loop: every call queues its own
    // browser-native smooth animation, which stacks up frame after frame
    // and makes the page appear to freeze after a second or two. Force
    // instant scrolling for the duration of the auto-scroll, then put
    // back whatever the page had before.
    const doc = document.documentElement;
    const previousScrollBehavior = doc.style.scrollBehavior;
    doc.style.scrollBehavior = "auto";

    // Give the fade-in transition a moment to finish before gliding down.
    const startTimeout = window.setTimeout(() => {
      let lastTime: number | null = null;

      const step = (time: number) => {
        if (lastTime === null) lastTime = time;
        const delta = (time - lastTime) / 1000;
        lastTime = time;

        const maxScroll = doc.scrollHeight - window.innerHeight;

        if (window.scrollY >= maxScroll - 1) {
          autoScrollFrame.current = null;
          return;
        }

        window.scrollTo(0, window.scrollY + AUTO_SCROLL_SPEED * delta);
        autoScrollFrame.current = requestAnimationFrame(step);
      };

      autoScrollFrame.current = requestAnimationFrame(step);
    }, 900);

    return () => {
      window.clearTimeout(startTimeout);
      stopAutoScroll();
      cancelEvents.forEach((evt) =>
        window.removeEventListener(evt, stopAutoScroll)
      );
      doc.style.scrollBehavior = previousScrollBehavior;
    };
  }, [opened]);

  return (
    <>
      <SplashOverlay onOpen={handleOpen} />
      <div
        className={`transition-opacity duration-700 ${
          opened ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!opened}
      >
        {children}
      </div>
      <MusicButton ref={musicRef} />
    </>
  );
}