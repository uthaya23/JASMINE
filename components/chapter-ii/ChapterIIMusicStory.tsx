"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Heart, Music2, Pause, Play, SkipBack, SkipForward, Volume2 } from "lucide-react";
import Link from "next/link";
import "./music-story.css";

const chapters = [
  {
    number: "01",
    title: "The song my heart was already singing",
    shortTitle: "The first note",
    song: "Iktara",
    film: "Wake Up Sid",
    singers: "Kavita Seth",
    video: "fSS_R91Nimw",
    image: "/images/hero_couple_starlight.jpg",
    place: "A quiet balcony above Agrabah",
    narration: [
      "Jasmine, do you remember how a song sometimes finds you before you even know what you are feeling?",
      "That is how you entered my world. Nothing announced it. No grand entrance, no trumpet in the palace. Just a quiet moment, and somehow my heart began to sound different.",
      "If I could go back to that first note, I would still choose to hear it."
    ],
    transition: "And once my heart had found its song, I wanted to show you how wide the world could be."
  },
  {
    number: "02",
    title: "If I could gather every star",
    shortTitle: "A sky for two",
    song: "Tere Vaaste",
    film: "Zara Hatke Zara Bachke",
    singers: "Varun Jain, Sachin-Jigar, Shadab Faridi & Altamash Faridi",
    video: "g5WZLO8BAC8",
    image: "/images/flying_carpet_twilight.jpg",
    place: "Above the rooftops, on the magic carpet",
    narration: [
      "Come closer, Jasmine. There is a whole sky waiting for us.",
      "I used to think the greatest thing I could do was bring you the moon and all its stars. But then I understood: the sky is only beautiful because I get to look at it with you.",
      "If the stars could hear me, every one of them would know your name."
    ],
    transition: "But the most beautiful journeys are not always the ones that keep us side by side."
  },
  {
    number: "03",
    title: "Even the distance learns your name",
    shortTitle: "Across the miles",
    song: "Ranjha",
    film: "Shershaah",
    singers: "B Praak, Jasleen Royal & Romy",
    video: "V7LwfY5U5WI",
    image: "/images/do_you_trust_me.jpg",
    place: "Two windows, one endless night",
    narration: [
      "There are nights when Agrabah feels quieter than usual. The stars are still there, the palace lamps still glow, but I find myself wishing the distance between us knew how to disappear.",
      "Until it does, I will meet you in every call, every message, every little moment we manage to steal from our separate days.",
      "Being far from you is not the same as being away from you."
    ],
    transition: "And in all that waiting, I learned what I wanted most was not a perfect world. It was you, in the ordinary parts of it."
  },
  {
    number: "04",
    title: "The place my heart calls home",
    shortTitle: "A softer kind of magic",
    song: "Apna Bana Le",
    film: "Bhediya",
    singers: "Arijit Singh & Sachin-Jigar",
    video: "ElZfdU54Cp8",
    image: "/images/divine_lotus_celestial.jpg",
    place: "Jasmine's garden, just after the rain",
    narration: [
      "I have seen palaces, hidden caves and skies painted with magic. None of them has ever felt as peaceful as the thought of being understood by you.",
      "I do not need every day to be extraordinary. Give me your laughter, your little stories, your sleepy goodnights and the simple comfort of knowing we are choosing each other.",
      "If home could be a person, I think my heart has already found its address."
    ],
    transition: "So let me make you one promise before the last song begins."
  },
  {
    number: "05",
    title: "Every road leads back to you",
    shortTitle: "The promise",
    song: "O Maahi",
    film: "Dunki",
    singers: "Arijit Singh",
    video: "Etkd-07gnxM",
    image: "/images/finale_magic_carpet_balcony.jpg",
    place: "The palace balcony, just before sunrise",
    narration: [
      "My dearest Jasmine, this story does not end when the music fades. It carries on in the next hello, the next visit, the next ordinary day that becomes precious because it belongs to us.",
      "I cannot promise that every mile will be easy. I can promise that distance will never get to decide how much you mean to me.",
      "When the last star disappears and the sky turns gold, look up. Somewhere beneath that same sky, I will be thinking of you.",
      "Until I can hold your hand again, keep this little piece of my heart with you."
    ],
    transition: "This is not the end of our story. It is simply the part where the music says what I sometimes cannot."
  }
];

export default function ChapterIIMusicStory() {
  const [index, setIndex] = useState(0);
  const [opened, setOpened] = useState(false);
  const [playerReady, setPlayerReady] = useState(false);
  const [showNote, setShowNote] = useState(true);
  const chapter = chapters[index];
  const videoUrl = useMemo(() => `https://www.youtube-nocookie.com/embed/${chapter.video}?autoplay=1&controls=1&rel=0&modestbranding=1&playsinline=1`, [chapter.video]);

  const selectChapter = (next: number) => {
    const bounded = Math.max(0, Math.min(chapters.length - 1, next));
    setIndex(bounded);
    setPlayerReady(false);
    setShowNote(true);
  };

  return (
    <main className="jasmine-music">
      <div className="jm-sky" aria-hidden="true" />
      <header className="jm-header">
        <Link href="/chapter-ii" className="jm-back"><ArrowLeft size={15} /> BACK TO CHAPTER II</Link>
        <div className="jm-mark">ALADDIN <span>✦</span> JASMINE</div>
        <div className="jm-chapter-mark">A MUSICAL STORY · CHAPTER II</div>
      </header>

      {!opened ? (
        <motion.section className="jm-invitation" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="jm-kicker">A LETTER FROM ALADDIN</div>
          <h1>For the girl<br /><em>who became my whole sky.</em></h1>
          <p>Five songs. Five little moments. One story I wanted you to hear.</p>
          <div className="jm-letter">
            <span>✦</span>
            <p>My dearest Jasmine,</p>
            <p>I could tell you this story in a thousand words. But tonight, I thought I would let five songs tell it with me.</p>
            <p>Will you listen?</p>
            <small>— Aladdin</small>
          </div>
          <button className="jm-gold-button" onClick={() => setOpened(true)}>Open our story <ArrowRight size={17} /></button>
          <div className="jm-footnote">BEST EXPERIENCED WITH SOUND · 5 SONGS · 1 STORY</div>
        </motion.section>
      ) : (
        <div className="jm-layout">
          <section className="jm-scene">
            <AnimatePresence mode="wait">
              <motion.div key={chapter.number} className="jm-art-frame" initial={{ opacity: 0, scale: .985 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.015 }} transition={{ duration: .55 }}>
                <img className="jm-scene-image" src={chapter.image} alt={chapter.place} />
                <div className="jm-image-shade" />
                <img className="jm-aladdin" src="/Characters/aladdin.webp" alt="Aladdin" />
                <img className="jm-jasmine" src="/Characters/jasmine.webp" alt="Jasmine" />
                <div className="jm-scene-caption"><span>{chapter.place}</span><b>{chapter.number} / 05</b></div>
              </motion.div>
            </AnimatePresence>
            <div className="jm-scene-dots">
              {chapters.map((item, i) => <button key={item.number} onClick={() => selectChapter(i)} className={i === index ? "active" : ""} aria-label={`Go to song ${i + 1}: ${item.song}`} />)}
            </div>
          </section>

          <section className="jm-story-panel">
            <div className="jm-kicker">ACT {chapter.number} · {chapter.shortTitle}</div>
            <AnimatePresence mode="wait">
              <motion.div key={chapter.number} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: .35 }}>
                <h1>{chapter.title}</h1>
                {showNote && <div className="jm-narration">{chapter.narration.map((line, i) => <p key={i}>{line}</p>)}</div>}
                <button className="jm-note-toggle" onClick={() => setShowNote(v => !v)}>{showNote ? "Fold Aladdin's letter" : "Read Aladdin's letter"}</button>
                <p className="jm-transition">{chapter.transition}</p>
              </motion.div>
            </AnimatePresence>

            <div className="jm-song-card">
              <div className="jm-song-top"><span><Music2 size={14} /> THE SONG FOR THIS MOMENT</span><span>{chapter.number} / 05</span></div>
              <div className="jm-song-title">{chapter.song}</div>
              <div className="jm-song-meta">{chapter.singers} · {chapter.film}</div>
              {!playerReady ? (
                <button className="jm-play-button" onClick={() => setPlayerReady(true)}><Play size={16} fill="currentColor" /> Play this chapter's song</button>
              ) : (
                <div className="jm-video-wrap">
                  <iframe key={chapter.video} src={videoUrl} title={`Play ${chapter.song}`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
                </div>
              )}
              <div className="jm-player-note"><Volume2 size={13} /> Music is played through the official YouTube music video embed.</div>
            </div>

            <div className="jm-controls">
              <button onClick={() => selectChapter(index - 1)} disabled={index === 0}><SkipBack size={16} /> Previous</button>
              {index < chapters.length - 1 ? (
                <button className="jm-next" onClick={() => selectChapter(index + 1)}>Next chapter <ArrowRight size={16} /></button>
              ) : (
                <button className="jm-next" onClick={() => { setOpened(false); setIndex(0); setPlayerReady(false); }}>Read the letter again <Heart size={15} /></button>
              )}
            </div>
            <div className="jm-track-list">
              {chapters.map((item, i) => <button key={item.number} className={i === index ? "selected" : ""} onClick={() => selectChapter(i)}><span>{item.number}</span><span>{item.song}</span><small>{item.shortTitle}</small></button>)}
            </div>
          </section>
        </div>
      )}
      <footer className="jm-footer">MADE OF FIVE SONGS, A THOUSAND FEELINGS, AND ONE JASMINE <span>✦</span></footer>
    </main>
  );
}
