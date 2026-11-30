"use client";

import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import { PARTS, UI, type PartId } from "./content";
import { useMusic } from "./hooks/useMusic";
import { cueIndexForPart } from "./songs";
import { useProgress } from "./hooks/useProgress";
import StarSky from "./stage/StarSky";
import MoonNav from "./ui/MoonNav";
import MusicSeal from "./ui/MusicSeal";
import Songbook from "./ui/Songbook";
import PartTransition from "./ui/PartTransition";
import Opening from "./scenes/Opening";
import OurFirstDay from "./scenes/OurFirstDay";
import OurLanguage from "./scenes/OurLanguage";
import TwoWorlds from "./scenes/TwoWorlds";
import GirlBehindTheName from "./scenes/GirlBehindTheName";
import MomentsWaiting from "./scenes/MomentsWaiting";
import StillChooseOurStory from "./scenes/StillChooseOurStory";
import type { SceneProps } from "./scenes/types";
import styles from "./chapter.module.css";

const PART_SCENES: Record<PartId, ComponentType<SceneProps>> = {
  "first-day": OurFirstDay,
  "our-language": OurLanguage,
  "two-worlds": TwoWorlds,
  her: GirlBehindTheName,
  waiting: MomentsWaiting,
  choosing: StillChooseOurStory,
};

/** Sky palette for each scene (index 0 is the opening). */
const SKIES = [
  "linear-gradient(180deg,#03041a 0%,#0c0b2e 48%,#241a4a 82%,#3d2550 100%)",
  "linear-gradient(180deg,#050822 0%,#141441 50%,#33204f 84%,#55304f 100%)",
  "linear-gradient(180deg,#110d2c 0%,#2c1b46 46%,#6a3a4f 82%,#9a5b4f 100%)",
  "linear-gradient(180deg,#03061a 0%,#0b1338 52%,#1a2756 86%,#26315c 100%)",
  "linear-gradient(180deg,#02031a 0%,#0b0a30 50%,#22144a 85%,#311a52 100%)",
  "linear-gradient(180deg,#080a28 0%,#221d4c 50%,#5c3e5e 82%,#8e5f5c 100%)",
  "linear-gradient(180deg,#03041a 0%,#100e3c 52%,#2e1d55 86%,#432759 100%)",
];

const TIMING = { swap: 1150, end: 3200, reducedSwap: 220, reducedEnd: 900 };

export default function ChapterII({ availableSongs }: { availableSongs: string[] }) {
  const prefersReduced = useReducedMotion() ?? false;
  const music = useMusic(availableSongs);
  const progress = useProgress();

  const [scene, setScene] = useState(0);
  const [maxReached, setMaxReached] = useState(0);
  const [transitionTo, setTransitionTo] = useState<number | null>(null);
  const [songbookOpen, setSongbookOpen] = useState(false);
  const timers = useRef<number[]>([]);

  const part = scene > 0 ? PARTS[scene - 1] : null;
  const moonPhase = part ? part.moon : 0.08;

  useEffect(() => {
    if (progress.saved) setMaxReached((m) => Math.max(m, progress.saved!.part + 1));
  }, [progress.saved]);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const goTo = useCallback(
    (to: number) => {
      if (to === scene || transitionTo !== null || to < 0 || to > PARTS.length) return;
      const target = to > 0 ? PARTS[to - 1] : null;
      setTransitionTo(to);
      music.cueForPart(target?.id ?? null);
      const swap = prefersReduced ? TIMING.reducedSwap : TIMING.swap;
      const end = prefersReduced ? TIMING.reducedEnd : TIMING.end;
      timers.current.push(
        window.setTimeout(() => {
          setScene(to);
          setMaxReached((m) => Math.max(m, to));
          if (to > 0) progress.remember(to - 1);
        }, swap),
        window.setTimeout(() => setTransitionTo(null), end),
      );
    },
    [music, prefersReduced, progress, scene, transitionTo],
  );

  const handleBegin = useCallback(
    ({ withMusic, resumeAt }: { withMusic: boolean; resumeAt?: number }) => {
      const to = resumeAt ?? 1;
      if (withMusic) music.begin(PARTS[to - 1].id);
      goTo(to);
    },
    [goTo, music],
  );

  const handleRestart = useCallback(() => {
    progress.reset();
    setMaxReached(1);
    goTo(1);
  }, [goTo, progress]);

  const { complete } = progress;
  const completePart = useCallback(() => {
    if (part) complete(part.id);
  }, [part, complete]);

  /** The song that starts with a part, if any. Parts without their own song show nothing. */
  const transitionSong = (to: number) => {
    const playing = music.state.status === "playing" || music.state.status === "loading";
    if (!playing) return undefined;
    const label = (t?: { title: string; artist: string }) => (t ? `${t.title} \u00b7 ${t.artist}` : undefined);
    if (!music.state.followStory) return label(music.state.track);
    const idx = cueIndexForPart(PARTS[to - 1].id);
    return idx === -1 ? undefined : label(music.state.playlist[idx]);
  };

  const PartScene = part ? PART_SCENES[part.id] : null;
  const completed = part ? progress.completed.includes(part.id) : false;
  const isFinale = part?.id === "choosing";

  return (
    <MotionConfig reducedMotion="user">
      <main className={styles.shell} data-scene={part?.id ?? "opening"}>
        {/* Sky: gradient crossfades between scenes, stars persist across all of them. */}
        <AnimatePresence initial={false}>
          <motion.div
            key={scene}
            className={styles.sky}
            style={{ backgroundImage: SKIES[scene] }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
          />
        </AnimatePresence>
        <div className={styles.nebula} aria-hidden="true" />
        <StarSky className={styles.stars} ignite reducedMotion={prefersReduced} warmth={scene === 2 ? 0.6 : 0} />

        <header className={styles.header}>
          <a href="/" className={styles.back} aria-label="Return to Chapter I">
            <span aria-hidden="true">&#8249;</span> {UI.backToChapterOne}
          </a>
          {scene > 0 && (
            <MoonNav current={scene} maxReached={maxReached} completed={progress.completed} onSelect={goTo} />
          )}
          <MusicSeal status={music.state.status} onOpen={() => setSongbookOpen(true)} />
        </header>

        <div className={styles.stage}>
          <AnimatePresence mode="wait">
            {scene === 0 || !PartScene ? (
              <Opening
                key="opening"
                reducedMotion={prefersReduced}
                moonPhase={moonPhase}
                resumePart={progress.saved && progress.saved.part > 0 ? progress.saved.part + 1 : null}
                onBegin={handleBegin}
              />
            ) : (
              <motion.section
                key={part!.id}
                className={styles.sceneWrap}
                aria-labelledby={`c2-${part!.id}-title`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <PartScene
                  reducedMotion={prefersReduced}
                  completed={completed}
                  onComplete={completePart}
                  onRestart={handleRestart}
                  musicOn={music.state.status === "playing" || music.state.status === "loading"}
                />
              </motion.section>
            )}
          </AnimatePresence>
        </div>

        {part && !isFinale && (
          <footer className={styles.footer}>
            <AnimatePresence mode="wait">
              {completed ? (
                <motion.button
                  key="continue"
                  type="button"
                  className={styles.continue}
                  onClick={() => goTo(scene + 1)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  {UI.continue}
                  <span aria-hidden="true" className={styles.continueArrow}>&#10230;</span>
                </motion.button>
              ) : (
                <motion.button
                  key="skip"
                  type="button"
                  className={styles.skip}
                  onClick={() => goTo(scene + 1)}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: { duration: 0.6, delay: 2 } }}
                  exit={{ opacity: 0, transition: { duration: 0.2 } }}
                >
                  {UI.skip}
                </motion.button>
              )}
            </AnimatePresence>
          </footer>
        )}

        <AnimatePresence>
          {transitionTo !== null && transitionTo > 0 && (
            <PartTransition
              key={`t${transitionTo}`}
              part={PARTS[transitionTo - 1]}
              reducedMotion={prefersReduced}
              songTitle={transitionSong(transitionTo)}
            />
          )}
        </AnimatePresence>

        <Songbook
          open={songbookOpen}
          onClose={() => setSongbookOpen(false)}
          music={music}
          availableSongs={availableSongs}
        />

        {music.state.notice && !songbookOpen && (
          <div className={styles.toast} role="status">
            <span>{music.state.notice}</span>
            <button type="button" onClick={music.dismissNotice} aria-label="Dismiss">
              &times;
            </button>
          </div>
        )}
      </main>
    </MotionConfig>
  );
}
