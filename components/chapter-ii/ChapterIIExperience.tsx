"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { STORY } from "./story";
import StoryBackdrop from "./StoryBackdrop";

const tracks = [
  {title:"Pehli Dafa",artist:"Atif Aslam",src:"/audio/01-pehli-dafa.mp3"},
  {title:"Tere Sang Yaara",artist:"Atif Aslam",src:"/audio/02-tere-sang-yaara.mp3"},
  {title:"Humsafar",artist:"Akhil Sachdeva",src:"/audio/03-humsafar.mp3"},
  {title:"Hawayein",artist:"Arijit Singh",src:"/audio/04-hawayein.mp3"},
  {title:"Enna Sona",artist:"Arijit Singh",src:"/audio/05-enna-sona.mp3"},
  {title:"Nazm Nazm",artist:"Arko",src:"/audio/06-nazm-nazm.mp3"},
  {title:"Dil Diyan Gallan",artist:"Atif Aslam",src:"/audio/07-dil-diyan-gallan.mp3"},
  {title:"Gerua",artist:"Arijit Singh",src:"/audio/08-gerua.mp3"},
  {title:"Tera Chehra",artist:"Arijit Singh",src:"/audio/09-tera-chehra.mp3"},
  {title:"Jeena Jeena",artist:"Atif Aslam",src:"/audio/10-jeena-jeena.mp3"},
];

export default function ChapterIIExperience() {
  const [index,setIndex]=useState(0);
  const [started,setStarted]=useState(false);
  const [gateStep,setGateStep]=useState<"sealed"|"opened"|"entered">("sealed");
  const [discovered,setDiscovered]=useState(false);
  const [showStory,setShowStory]=useState(true);
  const [playing,setPlaying]=useState(false);
  const [trackIndex,setTrackIndex]=useState(0);
  const [muted,setMuted]=useState(false);
  const [reducedMotion,setReducedMotion]=useState(false);
  const [cinematic,setCinematic]=useState(false);
  const audio=useRef<HTMLAudioElement|null>(null);
  const scene=STORY[index];
  const progress=Math.round(((index+1)/STORY.length)*100);
  const isFinal=index===STORY.length-1;

  useEffect(()=>{const saved=Number(localStorage.getItem("jasmine-chapter-ii-progress")||"0");if(Number.isFinite(saved)&&saved>0&&saved<STORY.length)setIndex(saved);setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);},[]);
  useEffect(()=>{localStorage.setItem("jasmine-chapter-ii-progress",String(index));},[index]);
  useEffect(()=>{if(audio.current){audio.current.volume=muted?0:0.38;}},[muted]);
  const changeTrack=useCallback((next:number)=>{const n=(next+tracks.length)%tracks.length;setTrackIndex(n);if(audio.current){audio.current.src=tracks[n].src;audio.current.load();if(playing)audio.current.play().catch(()=>setPlaying(false));}},[playing]);
  const toggleMusic=()=>{if(!audio.current)return;if(playing){audio.current.pause();setPlaying(false);}else{audio.current.play().then(()=>setPlaying(true)).catch(()=>setPlaying(false));}};
  const enterAgrabah=()=>{setGateStep("entered");setStarted(true);setIndex(0);setDiscovered(false);setShowStory(true);};
  const next=()=>{if(isFinal){setIndex(0);setStarted(false);setGateStep("sealed");setDiscovered(false);return;}setIndex(v=>Math.min(v+1,STORY.length-1));setDiscovered(false);setShowStory(true);};
  const discover=()=>{setDiscovered(true);setShowStory(true);};
  const restart=()=>{setIndex(0);setDiscovered(false);setStarted(false);setGateStep("sealed");localStorage.removeItem("jasmine-chapter-ii-progress");};

  return <main className={cinematic?"j2-shell j2-shell-cinematic":"j2-shell"}>
    <audio ref={audio} src={tracks[trackIndex].src} loop preload="none" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onError={()=>setPlaying(false)}/>
    <div className="j2-world"><StoryBackdrop environment={scene.environment} onDiscover={discover} reducedMotion={reducedMotion}/></div>
    <div className="j2-vignette"/>
    <header className="j2-top">
      <a href="/" className="j2-back">← CHAPTER I</a>
      <div className="j2-brand">JASMINE <span>✦</span> CHAPTER II</div>
      <div className="j2-header-actions"><button className="j2-cinematic-toggle" onClick={()=>setCinematic(v=>!v)}>{cinematic?"EXIT CINEMATIC":"CINEMATIC VIEW"}</button><button className="j2-icon" onClick={()=>setMuted(v=>!v)} aria-label={muted?"Unmute":"Mute"}>{muted?"◌":"♫"}</button></div>
    </header>
    <div className="j2-progress"><div style={{width:progress+"%"}}/></div>
    <AnimatePresence mode="wait">
      {!started ? <motion.section key="invitation-gate" className={`j2-gate j2-gate-${gateStep}`} initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-18}} transition={{duration:0.8}}>
        <p className="j2-eyebrow">A MESSAGE FROM AGRABAH</p>
        <h1 className="j2-gate-title">An invitation<br/><em>for Jasmine</em></h1>
        <div className={`j2-envelope ${gateStep==="opened"?"j2-envelope-open":""}`}>
          <div className="j2-envelope-flap"/>
          <div className="j2-letter">
            <span className="j2-letter-mark">✦</span>
            <p className="j2-letter-to">My dearest Jasmine,</p>
            <p>Beyond the palace walls, beneath a sky full of stars, a little adventure is waiting for us.</p>
            <p>Will you let me show you?</p>
            <span className="j2-letter-sign">— Aladdin</span>
          </div>
          <div className="j2-envelope-front"><span>✦</span></div>
          {gateStep==="sealed"&&<button className="j2-seal" onClick={()=>setGateStep("opened")} aria-label="Open Aladdin's sealed invitation">✦</button>}
        </div>
        {gateStep==="sealed" ? <button className="j2-primary" onClick={()=>setGateStep("opened")}>Open your invitation <span>✦</span></button> : <button className="j2-primary" onClick={enterAgrabah}>Enter Agrabah <span>→</span></button>}
        <p className="j2-small">A PRIVATE FAIRYTALE · {STORY.length} MOMENTS TO DISCOVER</p>
      </motion.section> : <motion.section key={scene.id} className="j2-story" aria-live="polite" aria-atomic="true" initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-16}} transition={{duration:0.8}}>
        <p className="j2-eyebrow">{scene.act}</p>
        <h2>{scene.title}</h2>
        <p className="j2-subtitle">{scene.subtitle}</p>
        {showStory&&<div className="j2-copy">{scene.narration.split("\n\n").map((line,i)=><p key={i}>{line}</p>)}</div>}
        {discovered&&<motion.div className="j2-discovery" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}}><span>✧ A LITTLE DISCOVERY ✧</span><p>{scene.discovery}</p></motion.div>}
        <div className="j2-actions">
          {!discovered&&<button className="j2-secondary" onClick={discover}>{scene.prompt}</button>}
          <button className="j2-primary" onClick={next}>{isFinal?"Experience again":"Continue the story"} <span>→</span></button>
        </div>
        <button className="j2-quiet" onClick={()=>setShowStory(v=>!v)}>{showStory?"Hide story text":"Show story text"}</button>
      </motion.section>}
    </AnimatePresence>
    {started&&cinematic&&<div className="j2-cinematic-hint">TAP THE ILLUSTRATION TO DISCOVER</div>}
    {started&&cinematic&&<button className="j2-cinematic-next" onClick={next}>{isFinal?"REPLAY THE TALE":"CONTINUE THE STORY"} <span>→</span></button>}
    <footer className="j2-bottom">
      <div className="j2-track"><span className={playing?"j2-eq j2-eq-on":"j2-eq"}>▮ ▮ ▮</span><span>{tracks[trackIndex].title}</span><small>{tracks[trackIndex].artist}</small></div>
      <div className="j2-audio-controls">
        <button onClick={()=>changeTrack(trackIndex-1)} aria-label="Previous song">‹</button>
        <button className="j2-play" onClick={toggleMusic} aria-label={playing?"Pause music":"Play music"}>{playing?"Ⅱ":"▶"}</button>
        <button onClick={()=>changeTrack(trackIndex+1)} aria-label="Next song">›</button>
      </div>
      <div className="j2-count">{String(index+1).padStart(2,"0")} / {String(STORY.length).padStart(2,"0")}</div>
    </footer>
    {started&&<button className="j2-restart" onClick={restart}>Restart chapter</button>}
  </main>;
}
