"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Howl } from "howler";
import { tracks, type Track } from "@/data/tracks";

export type RepeatMode = "off" | "all" | "one";

/**
 * The tonearm's physical state drives both the SVG rotation of the arm
 * and whether the vinyl is allowed to spin. "lifted" and "seeking" are
 * transient states used during the track-change choreography.
 */
export type ArmState = "off-record" | "lowering" | "seated" | "lifting";

interface PlayerContextValue {
  tracks: Track[];
  currentIndex: number;
  currentTrack: Track;
  isPlaying: boolean;
  isTransitioning: boolean;
  armState: ArmState;
  isSpinning: boolean;
  progress: number; // seconds
  duration: number; // seconds
  volume: number; // 0-1
  repeat: RepeatMode;
  shuffle: boolean;
  hasEntered: boolean;
  enterRoom: () => void;
  togglePlay: () => void;
  playTrackAt: (index: number) => void;
  next: () => void;
  previous: () => void;
  seek: (seconds: number) => void;
  setVolume: (v: number) => void;
  cycleRepeat: () => void;
  toggleShuffle: () => void;
}

const PlayerContext = createContext<PlayerContextValue | null>(null);

const ARM_LOWER_MS = 480;
const STOP_SPIN_MS = 300;
const CROSSFADE_MS = 260;

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [armState, setArmState] = useState<ArmState>("off-record");
  const [isSpinning, setIsSpinning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.75);
  const [repeat, setRepeat] = useState<RepeatMode>("off");
  const [shuffle, setShuffle] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);

  const howlRef = useRef<Howl | null>(null);
  const rafRef = useRef<number | null>(null);
  const shuffleHistory = useRef<number[]>([]);
  // Howl instances are long-lived and their onend callback is created once;
  // routing through a ref means it always calls the *current* logic instead
  // of whatever repeat/shuffle/currentIndex were in scope when it was built.
  const handleTrackEndRef = useRef<() => void>(() => {});

  const currentTrack = tracks[currentIndex];

  // ---- progress polling ----------------------------------------------
  const stopPolling = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
  }, []);

  const startPolling = useCallback(() => {
    stopPolling();
    const tick = () => {
      const h = howlRef.current;
      if (h) {
        setProgress(h.seek() as number);
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [stopPolling]);

  // ---- load a track into Howler ---------------------------------------
  const loadTrack = useCallback(
    (index: number, autoplay: boolean) => {
      const track = tracks[index];
      howlRef.current?.unload();

      const howl = new Howl({
        src: [track.audio],
        html5: true,
        volume,
        // Howler calls its event callbacks with `this` bound to the Howl
        // instance, so a regular function here avoids closing over the
        // `howl` const above — which can fire (via onload) before that
        // const finishes initializing, throwing a use-before-init error.
        onload: function (this: Howl) {
          setDuration(this.duration());
        },
        onplay: () => {
          setIsPlaying(true);
          startPolling();
        },
        onpause: () => {
          setIsPlaying(false);
          stopPolling();
        },
        onend: () => {
          handleTrackEndRef.current();
        },
      });

      howlRef.current = howl;
      setProgress(0);

      if (autoplay) howl.play();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [volume, startPolling, stopPolling]
  );

  const handleTrackEnd = useCallback(() => {
    if (repeat === "one") {
      howlRef.current?.play();
      return;
    }
    const isLast = currentIndex === tracks.length - 1;
    if (isLast && repeat === "off" && !shuffle) {
      setIsPlaying(false);
      setArmState("lifting");
      setIsSpinning(false);
      return;
    }
    goToRelative(1, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [repeat, currentIndex, shuffle]);

  useEffect(() => {
    handleTrackEndRef.current = handleTrackEnd;
  }, [handleTrackEnd]);

  // ---- the tonearm choreography for a track change ---------------------
  const changeTrack = useCallback(
    (index: number, autoplay: boolean) => {
      setIsTransitioning(true);
      setArmState("lifting");
      setIsSpinning(false);

      const h = howlRef.current;
      if (h && h.playing()) {
        h.fade(h.volume(), 0, CROSSFADE_MS);
      }

      window.setTimeout(() => {
        setCurrentIndex(index);
        loadTrack(index, autoplay);
        setArmState("lowering");

        window.setTimeout(() => {
          setArmState("seated");
          if (autoplay) setIsSpinning(true);
          setIsTransitioning(false);
        }, ARM_LOWER_MS);
      }, STOP_SPIN_MS);
    },
    [loadTrack]
  );

  const goToRelative = useCallback(
    (direction: 1 | -1, autoplay: boolean) => {
      let nextIndex: number;
      if (shuffle) {
        if (direction === 1) {
          const remaining = tracks
            .map((_, i) => i)
            .filter((i) => i !== currentIndex);
          nextIndex =
            remaining[Math.floor(Math.random() * remaining.length)] ??
            currentIndex;
          shuffleHistory.current.push(currentIndex);
        } else {
          nextIndex = shuffleHistory.current.pop() ?? currentIndex;
        }
      } else {
        nextIndex =
          (currentIndex + direction + tracks.length) % tracks.length;
      }
      changeTrack(nextIndex, autoplay);
    },
    [currentIndex, shuffle, changeTrack]
  );

  // ---- public controls ---------------------------------------------
  const enterRoom = useCallback(() => {
    if (hasEntered) return;
    setHasEntered(true);

    // Landing choreography: arm approaches, settles, a beat of silence,
    // a soft crackle, then the first track begins.
    setArmState("lowering");
    window.setTimeout(() => {
      setArmState("seated");

      const crackle = new Howl({
        src: ["/assets/audio/vinyl-crackle.mp3"],
        volume: 0.35,
      });
      crackle.play();

      window.setTimeout(() => {
        loadTrack(0, true);
        setIsSpinning(true);
      }, 800);
    }, ARM_LOWER_MS);
  }, [hasEntered, loadTrack]);

  const togglePlay = useCallback(() => {
    const h = howlRef.current;
    if (!h) return;
    if (h.playing()) {
      h.pause();
      setIsSpinning(false);
      setArmState("lifting");
    } else {
      h.play();
      setArmState("lowering");
      window.setTimeout(() => {
        setArmState("seated");
        setIsSpinning(true);
      }, ARM_LOWER_MS);
    }
  }, []);

  const playTrackAt = useCallback(
    (index: number) => {
      if (index === currentIndex && howlRef.current) {
        togglePlay();
        return;
      }
      changeTrack(index, true);
    },
    [currentIndex, changeTrack, togglePlay]
  );

  const next = useCallback(() => goToRelative(1, true), [goToRelative]);
  const previous = useCallback(() => {
    // If we're a few seconds into the track, restart it instead of
    // hopping back — matches how a real deck behaves.
    const h = howlRef.current;
    if (h && (h.seek() as number) > 3) {
      h.seek(0);
      setProgress(0);
      return;
    }
    goToRelative(-1, true);
  }, [goToRelative]);

  const seek = useCallback((seconds: number) => {
    howlRef.current?.seek(seconds);
    setProgress(seconds);
  }, []);

  const setVolume = useCallback((v: number) => {
    setVolumeState(v);
    howlRef.current?.volume(v);
  }, []);

  const cycleRepeat = useCallback(() => {
    setRepeat((r) => (r === "off" ? "all" : r === "all" ? "one" : "off"));
  }, []);

  const toggleShuffle = useCallback(() => setShuffle((s) => !s), []);

  useEffect(() => {
    return () => {
      stopPolling();
      howlRef.current?.unload();
    };
  }, [stopPolling]);

  const value = useMemo<PlayerContextValue>(
    () => ({
      tracks,
      currentIndex,
      currentTrack,
      isPlaying,
      isTransitioning,
      armState,
      isSpinning,
      progress,
      duration: duration || currentTrack.duration,
      volume,
      repeat,
      shuffle,
      hasEntered,
      enterRoom,
      togglePlay,
      playTrackAt,
      next,
      previous,
      seek,
      setVolume,
      cycleRepeat,
      toggleShuffle,
    }),
    [
      currentIndex,
      currentTrack,
      isPlaying,
      isTransitioning,
      armState,
      isSpinning,
      progress,
      duration,
      volume,
      repeat,
      shuffle,
      hasEntered,
      enterRoom,
      togglePlay,
      playTrackAt,
      next,
      previous,
      seek,
      setVolume,
      cycleRepeat,
      toggleShuffle,
    ]
  );

  return (
    <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used within PlayerProvider");
  return ctx;
}
