"use client";

import { useRef, useState, type ReactNode } from "react";
import SplashOverlay from "./SplashOverlay";
import MusicButton, { type MusicButtonHandle } from "./MusicButton";

interface AppShellProps {
  children: ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  const [opened, setOpened] = useState(false);
  const musicRef = useRef<MusicButtonHandle>(null);

  const handleOpen = () => {
    setOpened(true);
    musicRef.current?.play();
  };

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
