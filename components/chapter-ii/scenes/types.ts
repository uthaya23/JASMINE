export interface SceneProps {
  reducedMotion: boolean;
  /** Whether this part's star has already been collected. */
  completed: boolean;
  /** Call once the visitor has finished the part's interaction. */
  onComplete: () => void;
  /** Start Chapter II again from Part I (used by the finale). */
  onRestart: () => void;
  musicOn: boolean;
}
