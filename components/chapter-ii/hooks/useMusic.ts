"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { PartId } from "../content";
import { SONG_CUES, resolveCue, type Track } from "../songs";

export type MusicStatus = "off" | "loading" | "playing" | "paused" | "error";

export interface MusicState {
  status: MusicStatus;
  track: Track;
  playlist: Track[];
  currentTime: number;
  duration: number;
  followStory: boolean;
  notice: string | null;
}

const VOLUME = 0.55;
const FADE_MS = 650;

/**
 * One <audio> element, driven by the story. Nothing plays until the visitor
 * asks for it (a user gesture), and every failure is reported, not hidden.
 */
export function useMusic(availableSlugs: readonly string[]) {
  const available = useMemo(() => new Set(availableSlugs), [availableSlugs]);
  const playlist = useMemo(() => SONG_CUES.map((c) => resolveCue(c, available)), [available]);
  const cueIndexFor = useCallback(
    (part: PartId | null) => Math.max(0, SONG_CUES.findIndex((c) => c.part === part)),
    [],
  );

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<number | null>(null);
  const failedRef = useRef<Set<string>>(new Set());
  const wantPlayRef = useRef(false);

  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState<MusicStatus>("off");
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [followStory, setFollowStory] = useState(true);
  const [notice, setNotice] = useState<string | null>(null);

  const track = playlist[index];

  const getAudio = useCallback(() => {
    if (!audioRef.current && typeof window !== "undefined") {
      const a = new Audio();
      a.preload = "none";
      a.loop = true;
      a.volume = VOLUME;
      audioRef.current = a;
    }
    return audioRef.current;
  }, []);

  const cancelFade = () => {
    if (fadeRef.current !== null) cancelAnimationFrame(fadeRef.current);
    fadeRef.current = null;
  };

  /** Volume ramps are best-effort: iOS ignores element volume and simply cuts. */
  const fadeTo = useCallback((target: number, ms: number) => {
    const a = audioRef.current;
    if (!a) return Promise.resolve();
    cancelFade();
    const from = a.volume;
    const start = performance.now();
    return new Promise<void>((resolve) => {
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / ms);
        a.volume = Math.max(0, Math.min(1, from + (target - from) * t));
        if (t < 1) fadeRef.current = requestAnimationFrame(step);
        else {
          fadeRef.current = null;
          resolve();
        }
      };
      fadeRef.current = requestAnimationFrame(step);
    });
  }, []);

  const startTrack = useCallback(
    async (i: number, { fade = true }: { fade?: boolean } = {}) => {
      const a = getAudio();
      if (!a) return;
      const next = playlist[i];
      wantPlayRef.current = true;
      if (fade && !a.paused) await fadeTo(0, FADE_MS / 2);
      setIndex(i);
      setNotice(null);
      if (!a.src.endsWith(next.src)) {
        a.src = next.src;
        a.load();
        setCurrentTime(0);
        setDuration(0);
      }
      setStatus("loading");
      a.volume = fade ? 0 : VOLUME;
      try {
        await a.play();
        if (!wantPlayRef.current) {
          a.pause();
          return;
        }
        setStatus("playing");
        if (fade) void fadeTo(VOLUME, FADE_MS);
        else a.volume = VOLUME;
      } catch (err) {
        // NotAllowedError: the browser wants a fresh gesture. AbortError: superseded by a newer play().
        const name = err instanceof DOMException ? err.name : "";
        if (name === "AbortError") return;
        if (name === "NotAllowedError") {
          wantPlayRef.current = false;
          setStatus("paused");
          setNotice("Tap play to let the music begin.");
        }
        // Media errors are handled by the element's error listener below.
      }
    },
    [fadeTo, getAudio, playlist],
  );

  // Wire element events once.
  useEffect(() => {
    const a = getAudio();
    if (!a) return;
    const onTime = () => setCurrentTime(a.currentTime);
    const onMeta = () => setDuration(Number.isFinite(a.duration) ? a.duration : 0);
    const onWaiting = () => wantPlayRef.current && setStatus("loading");
    const onPlaying = () => setStatus("playing");
    const onPause = () => {
      if (!wantPlayRef.current) setStatus((s) => (s === "off" ? s : "paused"));
    };
    const onError = () => {
      const failedSrc = a.currentSrc || a.src;
      const failed = playlist.find((t) => failedSrc.endsWith(t.src));
      if (failed) failedRef.current.add(failed.id);
      const remaining = playlist.findIndex((t) => !failedRef.current.has(t.id));
      if (remaining === -1) {
        wantPlayRef.current = false;
        setStatus("error");
        setNotice("The music couldn't load right now. The story works beautifully in silence too.");
        return;
      }
      const message = `${failed?.title ?? "That song"} couldn't load, so the next song is playing instead.`;
      // startTrack clears notices when it begins, so set this one after it has started.
      void startTrack(remaining, { fade: false }).then(() => setNotice(message));
    };
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("loadedmetadata", onMeta);
    a.addEventListener("durationchange", onMeta);
    a.addEventListener("waiting", onWaiting);
    a.addEventListener("playing", onPlaying);
    a.addEventListener("pause", onPause);
    a.addEventListener("error", onError);
    return () => {
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("loadedmetadata", onMeta);
      a.removeEventListener("durationchange", onMeta);
      a.removeEventListener("waiting", onWaiting);
      a.removeEventListener("playing", onPlaying);
      a.removeEventListener("pause", onPause);
      a.removeEventListener("error", onError);
    };
  }, [getAudio, playlist, startTrack]);

  // Stop everything when leaving the chapter.
  useEffect(
    () => () => {
      cancelFade();
      const a = audioRef.current;
      if (a) {
        a.pause();
        a.removeAttribute("src");
        a.load();
      }
    },
    [],
  );

  const pause = useCallback(async () => {
    const a = audioRef.current;
    wantPlayRef.current = false;
    if (!a) return;
    await fadeTo(0, FADE_MS / 2);
    a.pause();
    a.volume = VOLUME;
    setStatus("paused");
  }, [fadeTo]);

  const play = useCallback(() => startTrack(index, { fade: true }), [index, startTrack]);

  const toggle = useCallback(() => {
    if (status === "playing" || status === "loading") void pause();
    else void play();
  }, [pause, play, status]);

  const next = useCallback(() => {
    setFollowStory(false);
    void startTrack((index + 1) % playlist.length);
  }, [index, playlist.length, startTrack]);

  const prev = useCallback(() => {
    setFollowStory(false);
    void startTrack((index - 1 + playlist.length) % playlist.length);
  }, [index, playlist.length, startTrack]);

  const select = useCallback(
    (i: number) => {
      setFollowStory(false);
      void startTrack(i);
    },
    [startTrack],
  );

  const seek = useCallback((t: number) => {
    const a = audioRef.current;
    if (a && Number.isFinite(t)) {
      a.currentTime = t;
      setCurrentTime(t);
    }
  }, []);

  /** Called by the story when a new part begins. */
  const cueForPart = useCallback(
    (part: PartId | null) => {
      if (!followStory) return;
      const i = cueIndexFor(part);
      if (status === "playing" || status === "loading") {
        if (i !== index) void startTrack(i);
      } else if (i !== index) {
        setIndex(i);
      }
    },
    [cueIndexFor, followStory, index, startTrack, status],
  );

  /** Begin music from a user gesture, at the cue for the given part. */
  const begin = useCallback((part: PartId | null) => void startTrack(cueIndexFor(part)), [cueIndexFor, startTrack]);

  // Lock-screen / notification controls on phones.
  useEffect(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator) || status === "off") return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: track.title,
        artist: track.artist,
        album: "Chapter II · The World We Are Creating",
      });
      navigator.mediaSession.setActionHandler("play", () => void play());
      navigator.mediaSession.setActionHandler("pause", () => void pause());
      navigator.mediaSession.setActionHandler("nexttrack", next);
      navigator.mediaSession.setActionHandler("previoustrack", prev);
    } catch {
      /* Media Session is optional. */
    }
  }, [next, pause, play, prev, status, track]);

  const state: MusicState = { status, track, playlist, currentTime, duration, followStory, notice };

  return {
    state,
    index,
    begin,
    toggle,
    next,
    prev,
    select,
    seek,
    cueForPart,
    setFollowStory,
    dismissNotice: () => setNotice(null),
  };
}

export type MusicController = ReturnType<typeof useMusic>;
