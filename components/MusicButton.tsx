"use client";

import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { Music2, Pause } from "lucide-react";

export interface MusicButtonHandle {
  play: () => void;
}

const MusicButton = forwardRef<MusicButtonHandle>(function MusicButton(_props, ref) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useImperativeHandle(ref, () => ({
    // Called right after the visitor taps "Open Invitation" so the music
    // starts as part of that same user gesture (autoplay would otherwise
    // be blocked by the browser).
    play: () => {
      const audio = audioRef.current;
      if (!audio) return;
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => {
          // Playback blocked — the visitor can start it with the button instead.
        });
    },
  }));

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => {
          /* playback blocked — visitor can retry */
        });
    }
  };

  return (
    <>
      {/* Replace /public/audio/music.mp3 with your own track */}
      <audio ref={audioRef} src="/audio/Teri-ore.mp3" loop preload="auto" />
      <button
        type="button"
        onClick={toggle}
        className="music-btn"
        aria-label={playing ? "Pause music" : "Play music"}
        title="Toggle music"
      >
        <span className={`music-ring${playing ? "" : " is-paused"}`} />
        {playing ? (
          <Pause className="h-[18px] w-[18px]" strokeWidth={1.8} fill="currentColor" />
        ) : (
          <Music2 className="h-[18px] w-[18px]" strokeWidth={1.8} />
        )}
      </button>
    </>
  );
});

export default MusicButton;
