"use client";

import { useMemo } from "react";

type Props = { environment: string; onDiscover: () => void; reducedMotion: boolean };

export default function StoryBackdrop({ environment, onDiscover, reducedMotion }: Props) {
  const stars = useMemo(() => Array.from({ length: 34 }, (_, i) => ({
    left: (i * 37 + 11) % 100,
    top: (i * 53 + 7) % 72,
    delay: (i % 8) * 0.45,
    size: i % 5 === 0 ? 3 : 1.5,
  })), []);
  const isSky = environment === "sky";
  const isGarden = environment === "garden";
  const isGenie = environment === "genie";
  const isSunrise = environment === "sunrise";
  const isCity = ["city", "palace", "balcony"].includes(environment);
  return <div className={`j2-art j2-art-${environment} ${reducedMotion ? "j2-art-still" : ""}`} aria-label="Illustrated fairytale scene">
    <div className="j2-art-sky"/>
    <div className="j2-art-moon"/>
    <div className="j2-art-stars" aria-hidden="true">
      {stars.map((star, i) => <i key={i} style={{ left: star.left+"%", top: star.top+"%", animationDelay: star.delay+"s", width: star.size, height: star.size }}/>)}
    </div>
    {isCity && <div className="j2-art-city" aria-hidden="true">
      {Array.from({length:13},(_,i)=><span key={i} style={{left:(i*7.4+2)+"%",height:(27+(i%6)*7)+"%"}}/>)}
      <div className="j2-art-palace"><i/><b/><em/></div>
    </div>}
    {isGarden && <div className="j2-art-garden" aria-hidden="true"><div className="j2-art-fountain"/>{Array.from({length:12},(_,i)=><i key={i} style={{left:(i*8.1+2)+"%",bottom:(10+(i%4)*5)+"%"}}/>)}</div>}
    {isGenie && <div className="j2-art-lamp" onClick={onDiscover} role="button" tabIndex={0} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();onDiscover();}}}><span/><b/><i/></div>}
    {isSky && <div className="j2-art-clouds" aria-hidden="true"><i/><b/><em/></div>}
    {isSunrise && <div className="j2-art-sunrise" aria-hidden="true"/>}
    <div className="j2-art-characters">
      <img className="j2-art-aladdin" src="/Characters/aladdin.webp" alt="Aladdin" draggable={false}/>
      <img className="j2-art-jasmine" src="/Characters/jasmine.webp" alt="Jasmine" draggable={false}/>
    </div>
    {isSky && <button className="j2-art-carpet" onClick={onDiscover} aria-label="Discover the flying carpet"><span/><i/><b/></button>}
    <div className="j2-art-glow"/>
  </div>;
}
