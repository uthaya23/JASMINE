"use client";

import { useEffect } from "react";

interface KeyboardActions {
  onTogglePlay: () => void;
  onNextTrack: () => void;
  onPrevTrack: () => void;
  onVolumeUp: () => void;
  onVolumeDown: () => void;
  onToggleMute: () => void;
  onToggleFullscreen: () => void;
  onTogglePlaylist: () => void;
  onToggleStoryOverlay?: () => void;
  onEscape?: () => void;
}

export function useKeyboardShortcuts(actions: KeyboardActions) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if typing in an input or textarea
      if (
        document.activeElement instanceof HTMLInputElement ||
        document.activeElement instanceof HTMLTextAreaElement
      ) {
        return;
      }

      switch (e.code) {
        case "Space":
          e.preventDefault();
          actions.onTogglePlay();
          break;
        case "ArrowRight":
          e.preventDefault();
          actions.onNextTrack();
          break;
        case "ArrowLeft":
          e.preventDefault();
          actions.onPrevTrack();
          break;
        case "ArrowUp":
          e.preventDefault();
          actions.onVolumeUp();
          break;
        case "ArrowDown":
          e.preventDefault();
          actions.onVolumeDown();
          break;
        case "KeyM":
          e.preventDefault();
          actions.onToggleMute();
          break;
        case "KeyF":
          e.preventDefault();
          actions.onToggleFullscreen();
          break;
        case "KeyP":
          e.preventDefault();
          actions.onTogglePlaylist();
          break;
        case "KeyL":
          if (actions.onToggleStoryOverlay) {
            e.preventDefault();
            actions.onToggleStoryOverlay();
          }
          break;
        case "Escape":
          if (actions.onEscape) {
            e.preventDefault();
            actions.onEscape();
          }
          break;
        default:
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [actions]);
}
