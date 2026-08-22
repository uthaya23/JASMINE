"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { SONGS_DATA, SongChapter } from "@/data/songs";
import { synthEngine } from "@/utils/synthAudio";

export interface CustomTrackMap {
  [trackId: number]: {
    url: string;
    fileName: string;
  };
}

export function useAudioPlayer() {
  const [currentSongIndex, setCurrentSongIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(240); // default simulated 4 mins
  const [volume, setVolume] = useState<number>(0.8);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isShuffle, setIsShuffle] = useState<boolean>(false);
  const [repeatMode, setRepeatMode] = useState<"off" | "all" | "one">("all");
  const [isUsingSynth, setIsUsingSynth] = useState<boolean>(true);
  const [customTracks, setCustomTracks] = useState<CustomTrackMap>({});
  const [audioFrequencyData, setAudioFrequencyData] = useState<Uint8Array>(new Uint8Array(32));

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<MediaElementAudioSourceNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const simulatedTimeIntervalRef = useRef<number | null>(null);

  const currentSong: SongChapter = SONGS_DATA[currentSongIndex] || SONGS_DATA[0];

  // Initialize Web Audio Analyser
  const initAnalyser = useCallback(() => {
    if (typeof window === "undefined") return;

    if (!audioContextRef.current) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioContextRef.current = new AudioCtx();
    }

    if (!analyserRef.current && audioContextRef.current) {
      analyserRef.current = audioContextRef.current.createAnalyser();
      analyserRef.current.fftSize = 64;
      analyserRef.current.smoothingTimeConstant = 0.8;
    }

    if (audioRef.current && audioContextRef.current && analyserRef.current && !sourceNodeRef.current) {
      try {
        sourceNodeRef.current = audioContextRef.current.createMediaElementSource(audioRef.current);
        sourceNodeRef.current.connect(analyserRef.current);
        analyserRef.current.connect(audioContextRef.current.destination);
      } catch (err) {
        // Element already connected or restricted
      }
    }
  }, []);

  // Update frequency data loop
  const updateFrequencies = useCallback(() => {
    if (analyserRef.current) {
      const data = new Uint8Array(analyserRef.current.frequencyBinCount);
      analyserRef.current.getByteFrequencyData(data);
      setAudioFrequencyData(data);
    } else {
      const synthAnalyser = synthEngine.getAnalyser();
      if (synthAnalyser) {
        const data = new Uint8Array(synthAnalyser.frequencyBinCount);
        synthAnalyser.getByteFrequencyData(data);
        setAudioFrequencyData(data);
      }
    }

    if (isPlaying) {
      animFrameRef.current = requestAnimationFrame(updateFrequencies);
    }
  }, [isPlaying]);

  useEffect(() => {
    if (isPlaying) {
      animFrameRef.current = requestAnimationFrame(updateFrequencies);
    } else if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
    }
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying, updateFrequencies]);

  // Handle Song Audio Source
  const playCurrentSong = useCallback(
    async (songIdx: number) => {
      const song = SONGS_DATA[songIdx];
      if (!song) return;

      const customTrack = customTracks[song.id];
      const audioUrl = customTrack ? customTrack.url : song.audioSrc;

      if (!audioRef.current && typeof window !== "undefined") {
        audioRef.current = new Audio();
      }

      const audio = audioRef.current;
      if (!audio) return;

      initAnalyser();
      if (audioContextRef.current?.state === "suspended") {
        audioContextRef.current.resume();
      }

      audio.src = audioUrl;
      audio.volume = isMuted ? 0 : volume;

      try {
        const playPromise = audio.play();
        if (playPromise !== undefined) {
          await playPromise;
          setIsUsingSynth(false);
          synthEngine.stop();
          setIsPlaying(true);
        }
      } catch (err) {
        // Fallback to procedural romantic synth engine
        setIsUsingSynth(true);
        synthEngine.playTrack(song.id, song.tempo || 80);
        setIsPlaying(true);
      }
    },
    [customTracks, isMuted, volume, initAnalyser]
  );

  // Simulated Time Progress for Synth or Local fallback
  useEffect(() => {
    if (isPlaying && isUsingSynth) {
      simulatedTimeIntervalRef.current = window.setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            handleNextTrack();
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    } else if (simulatedTimeIntervalRef.current) {
      clearInterval(simulatedTimeIntervalRef.current);
    }

    return () => {
      if (simulatedTimeIntervalRef.current) {
        clearInterval(simulatedTimeIntervalRef.current);
      }
    };
  }, [isPlaying, isUsingSynth, duration]);

  // Audio element listeners
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      if (!isUsingSynth) {
        setCurrentTime(audio.currentTime);
      }
    };

    const handleLoadedMetadata = () => {
      if (audio.duration && !isNaN(audio.duration)) {
        setDuration(audio.duration);
      }
    };

    const handleEnded = () => {
      handleNextTrack();
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [isUsingSynth]);

  const handleNextTrack = useCallback(() => {
    if (repeatMode === "one") {
      if (isUsingSynth) {
        setCurrentTime(0);
        synthEngine.playTrack(currentSong.id, currentSong.tempo || 80);
      } else if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
      }
      return;
    }

    let nextIndex = currentSongIndex + 1;
    if (isShuffle) {
      let rand = Math.floor(Math.random() * SONGS_DATA.length);
      if (rand === currentSongIndex) rand = (rand + 1) % SONGS_DATA.length;
      nextIndex = rand;
    }

    if (nextIndex >= SONGS_DATA.length) {
      if (repeatMode === "all") {
        nextIndex = 0;
      } else {
        setIsPlaying(false);
        synthEngine.stop();
        if (audioRef.current) audioRef.current.pause();
        return;
      }
    }

    setCurrentSongIndex(nextIndex);
    setCurrentTime(0);
    playCurrentSong(nextIndex);
  }, [currentSongIndex, isShuffle, repeatMode, isUsingSynth, currentSong, playCurrentSong]);

  const handlePrevTrack = useCallback(() => {
    if (currentTime > 5) {
      setCurrentTime(0);
      if (audioRef.current) audioRef.current.currentTime = 0;
      return;
    }

    let prevIndex = currentSongIndex - 1;
    if (prevIndex < 0) {
      prevIndex = SONGS_DATA.length - 1;
    }

    setCurrentSongIndex(prevIndex);
    setCurrentTime(0);
    playCurrentSong(prevIndex);
  }, [currentTime, currentSongIndex, playCurrentSong]);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      setIsPlaying(false);
      synthEngine.stop();
      if (audioRef.current) audioRef.current.pause();
    } else {
      playCurrentSong(currentSongIndex);
    }
  }, [isPlaying, currentSongIndex, playCurrentSong]);

  const selectTrack = useCallback(
    (index: number) => {
      setCurrentSongIndex(index);
      setCurrentTime(0);
      playCurrentSong(index);
    },
    [playCurrentSong]
  );

  const seek = useCallback(
    (timeInSeconds: number) => {
      setCurrentTime(timeInSeconds);
      if (audioRef.current && !isUsingSynth) {
        audioRef.current.currentTime = timeInSeconds;
      }
    },
    [isUsingSynth]
  );

  const changeVolume = useCallback((newVol: number) => {
    setVolume(newVol);
    if (audioRef.current) {
      audioRef.current.volume = newVol;
    }
    synthEngine.setVolume(newVol);
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (audioRef.current) {
        audioRef.current.volume = next ? 0 : volume;
      }
      synthEngine.setMute(next);
      return next;
    });
  }, [volume]);

  const toggleShuffle = useCallback(() => {
    setIsShuffle((prev) => !prev);
  }, []);

  const cycleRepeat = useCallback(() => {
    setRepeatMode((prev) => {
      if (prev === "off") return "all";
      if (prev === "all") return "one";
      return "off";
    });
  }, []);

  const uploadCustomTrack = useCallback((trackId: number, file: File) => {
    const url = URL.createObjectURL(file);
    setCustomTracks((prev) => ({
      ...prev,
      [trackId]: {
        url,
        fileName: file.name,
      },
    }));
  }, []);

  return {
    currentSong,
    currentSongIndex,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    isShuffle,
    repeatMode,
    isUsingSynth,
    customTracks,
    audioFrequencyData,
    togglePlay,
    handleNextTrack,
    handlePrevTrack,
    selectTrack,
    seek,
    changeVolume,
    toggleMute,
    toggleShuffle,
    cycleRepeat,
    uploadCustomTrack,
    playCurrentSong,
  };
}
