"use client";

import React, { useState, useCallback } from "react";
import { SONGS_DATA } from "@/data/songs";
import { useAudioPlayer } from "@/hooks/useAudioPlayer";
import { useSceneInteraction } from "@/hooks/useSceneInteraction";
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts";
import { IntroExperience } from "@/components/intro/IntroExperience";
import { CinematicSongIntro } from "@/components/intro/CinematicSongIntro";
import { SceneManager } from "@/components/scenes/SceneManager";
import { StoryOverlay } from "@/components/story/StoryOverlay";
import { FinalChapter } from "@/components/story/FinalChapter";
import { MusicPlayer } from "@/components/music/MusicPlayer";
import { PlaylistDrawer } from "@/components/music/PlaylistDrawer";
import { KeyboardShortcutsModal } from "@/components/ui/KeyboardShortcutsModal";
import { AudioDropzoneModal } from "@/components/ui/AudioDropzoneModal";
import { MagicCursor } from "@/components/scenes/MagicCursor";
import { ChapterTransition } from "@/components/story/ChapterTransition";

export default function Home() {
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const [showCinematicIntro, setShowCinematicIntro] = useState<boolean>(false);
  const [showFinale, setShowFinale] = useState<boolean>(false);
  const [showPlaylist, setShowPlaylist] = useState<boolean>(false);
  const [showShortcuts, setShowShortcuts] = useState<boolean>(false);
  const [showAudioDropzone, setShowAudioDropzone] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // 1. Audio Engine & Player Hook
  const {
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
  } = useAudioPlayer();

  // 2. Central Living World State Coordinator (Single Source of Truth)
  const world = useSceneInteraction({
    currentSong,
    currentSongIndex,
    isPlaying,
    isUsingSynth,
    frequencyData: audioFrequencyData,
    onNextTrack: handleNextTrack,
    onPrevTrack: handlePrevTrack,
  });

  // 3. Fullscreen toggle
  const handleToggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
      }
    }
  }, []);

  // 4. Keyboard Shortcuts
  useKeyboardShortcuts({
    onTogglePlay: togglePlay,
    onNextTrack: handleNextTrack,
    onPrevTrack: handlePrevTrack,
    onVolumeUp: () => changeVolume(Math.min(1, volume + 0.1)),
    onVolumeDown: () => changeVolume(Math.max(0, volume - 0.1)),
    onToggleMute: toggleMute,
    onToggleFullscreen: handleToggleFullscreen,
    onTogglePlaylist: () => setShowPlaylist((prev) => !prev),
    onEscape: () => {
      setShowPlaylist(false);
      setShowShortcuts(false);
      setShowAudioDropzone(false);
      setShowFinale(false);
    },
  });

  // 5. Begin Journey from Intro -> Launches Cinematic Intro before Song 1
  const handleBeginJourney = useCallback(() => {
    setHasStarted(true);
    setShowCinematicIntro(true);
  }, []);

  // 5b. When Cinematic Intro Completes -> Start Song 1 (Iktara)
  const handleCinematicIntroComplete = useCallback(() => {
    setShowCinematicIntro(false);
    playCurrentSong(0);
  }, [playCurrentSong]);

  // 6. Replay Journey from Finale
  const handleReplayJourney = useCallback(() => {
    setShowFinale(false);
    selectTrack(0);
  }, [selectTrack]);

  return (
    <main
      className="relative w-screen h-screen overflow-hidden bg-midnight-950 text-white select-none"
      style={{
        backgroundColor: "#030712",
        width: "100vw",
        height: "100vh",
        margin: 0,
        padding: 0,
        overflow: "hidden",
      }}
    >
      {/* 1. Intro Prologue Screen */}
      {!hasStarted && <IntroExperience onBeginJourney={handleBeginJourney} />}

      {/* 1b. 2-4s Cinematic Intro before Song 1 (Stars -> Moon & Lamp -> OUR LITTLE STORY -> Chapter 01 -> Iktara) */}
      {showCinematicIntro && (
        <CinematicSongIntro onComplete={handleCinematicIntroComplete} />
      )}

      {/* 2. Magical Stardust Cursor Trail */}
      <MagicCursor world={world} />

      {/* 3. Living Scene World (Central State Driven with Mobile Swipe Gestures) */}
      <SceneManager
        world={world}
        onSwipeNext={handleNextTrack}
        onSwipePrev={handlePrevTrack}
      />

      {/* 4. Cinematic Chapter Smoke Transition */}
      <ChapterTransition world={world} />

      {/* 5. Poetic Story & Chapter Overlay */}
      {hasStarted && !showFinale && (
        <StoryOverlay
          currentSong={currentSong}
          totalSongs={SONGS_DATA.length}
        />
      )}

      {/* 6. Master Music Player Dock */}
      {hasStarted && !showFinale && (
        <MusicPlayer
          currentSong={currentSong}
          isPlaying={isPlaying}
          currentTime={currentTime}
          duration={duration}
          volume={volume}
          isMuted={isMuted}
          isShuffle={isShuffle}
          repeatMode={repeatMode}
          frequencyData={audioFrequencyData}
          isUsingSynth={isUsingSynth}
          isFullscreen={isFullscreen}
          onTogglePlay={togglePlay}
          onNextTrack={() => {
            if (currentSongIndex === SONGS_DATA.length - 1) {
              setShowFinale(true);
            } else {
              handleNextTrack();
            }
          }}
          onPrevTrack={handlePrevTrack}
          onSeek={seek}
          onVolumeChange={changeVolume}
          onToggleMute={toggleMute}
          onToggleShuffle={toggleShuffle}
          onCycleRepeat={cycleRepeat}
          onTogglePlaylist={() => setShowPlaylist(true)}
          onToggleFullscreen={handleToggleFullscreen}
          onOpenShortcuts={() => setShowShortcuts(true)}
          onOpenAudioDropzone={() => setShowAudioDropzone(true)}
        />
      )}

      {/* 7. Chapters Playlist Drawer */}
      <PlaylistDrawer
        isOpen={showPlaylist}
        onClose={() => setShowPlaylist(false)}
        currentSongIndex={currentSongIndex}
        onSelectTrack={selectTrack}
        isPlaying={isPlaying}
        customTracks={customTracks}
        onOpenFinale={() => setShowFinale(true)}
      />

      {/* 8. Keyboard Shortcuts Modal */}
      <KeyboardShortcutsModal
        isOpen={showShortcuts}
        onClose={() => setShowShortcuts(false)}
      />

      {/* 9. Audio Tracks Manager Dropzone Modal */}
      <AudioDropzoneModal
        isOpen={showAudioDropzone}
        onClose={() => setShowAudioDropzone(false)}
        customTracks={customTracks}
        onUploadTrack={uploadCustomTrack}
      />

      {/* 10. Grand Finale Tribute Screen */}
      {showFinale && (
        <FinalChapter
          onReplay={handleReplayJourney}
          onExploreChapters={() => {
            setShowFinale(false);
            setShowPlaylist(true);
          }}
        />
      )}
    </main>
  );
}
