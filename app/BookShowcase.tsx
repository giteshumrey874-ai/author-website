"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import styles from "./BookShowcase.module.css";

type Motif = "attention" | "freedom" | "cage" | "brain" | "human" | "money";
type Slide = {
  title: string;
  image: string;
  topic: string;
  tagline: string;
  message: string;
  url: string;
  linkLabel: string;
  motif: Motif;
  background: string;
  accent: string;
  glow: string;
};

function Illustration({ motif }: { motif: Motif }) {
  return (
    <svg viewBox="0 0 640 520" className={styles.illustration} fill="none" aria-hidden="true">
      {motif === "attention" && <>
        <g className={styles.orbit}>
          {[75, 105, 140, 175, 215].map((r, i) => <circle key={r} cx="340" cy="258" r={r} stroke="currentColor" opacity={0.21 - i * 0.022} strokeWidth="1"/>)}
          <path d="M111 274 Q350 70 589 274 Q350 475 111 274" stroke="currentColor" strokeWidth="1" opacity=".45"/>
          <circle cx="535" cy="148" r="9" fill="#ef7a58"/>
          <circle cx="160" cy="385" r="4" fill="currentColor"/>
        </g>
        <g className={styles.signal}><circle cx="340" cy="258" r="230" stroke="currentColor" strokeDasharray="3 16" opacity=".32"/><circle cx="340" cy="28" r="3.5" fill="currentColor"/></g>
      </>}
      {motif === "freedom" && <>
        <g className={styles.flow} opacity=".55" stroke="currentColor" strokeWidth="1.3">
          <path d="M12 352 C110 352 205 175 310 266 S440 430 628 190"/>
          <path d="M12 375 C112 375 205 195 310 286 S440 450 628 210"/>
          <path d="M12 398 C112 398 205 215 310 306 S440 470 628 230"/>
          <path d="M12 421 C112 421 205 238 310 328 S440 490 628 252"/>
        </g>
        <g className={styles.thread}><path d="M110 160 C210 70 245 360 345 195 S450 74 566 126" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="380" opacity=".65"/><circle cx="566" cy="126" r="5" fill="currentColor"/></g>
      </>}
      {motif === "cage" && <>
        <circle cx="325" cy="246" r="164" fill="currentColor" opacity=".08"/>
        <g stroke="currentColor" strokeWidth="2" opacity=".56" className={styles.gateLeft}>
          {[110,139,168,197,226].map(x => <path key={x} d={`M${x} 82V432`}/>)}<path d="M98 82H245V432H98Z"/>
        </g>
        <g stroke="currentColor" strokeWidth="2" opacity=".56" className={styles.gateRight}>
          {[414,443,472,501,530].map(x => <path key={x} d={`M${x} 82V432`}/>)}<path d="M395 82H542V432H395Z"/>
        </g>
        <path className={styles.sunrise} d="M206 432 A119 119 0 0 1 444 432" stroke="currentColor" strokeWidth="1.2" strokeDasharray="5 10" opacity=".7"/>
      </>}
      {motif === "brain" && <>
        <g stroke="currentColor" strokeWidth="1.2" opacity=".48">
          <path d="M80 160 L174 90 278 187 365 95 459 175 550 93 M80 160 L135 305 238 390 340 275 460 390 547 280 M174 90 L135 305 278 187 340 275 459 175 547 280 L550 93 M238 390 L278 187 M365 95 L340 275 L460 390"/>
          {[[80,160],[174,90],[278,187],[365,95],[459,175],[550,93],[135,305],[238,390],[340,275],[460,390],[547,280]].map(([x,y],i)=><circle className={styles.node} style={{animationDelay:(i * .27)+"s"}} key={x+"-"+y} cx={x} cy={y} r={i%3===0?6:3.5} fill="currentColor"/>)}
        </g>
        <path className={styles.trace} d="M80 160 L174 90 278 187 340 275 460 390 547 280" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="80 560"/>
      </>}
      {motif === "human" && <>
        <g className={styles.layerOne} stroke="currentColor" strokeWidth="1.2" opacity=".5">
          <path d="M50 257 Q160 85 323 257 Q160 429 50 257Z"/>
          <path d="M50 257 Q160 125 323 257 Q160 389 50 257Z"/>
          <path d="M50 257 Q160 165 323 257 Q160 349 50 257Z"/>
          <circle cx="174" cy="257" r="46" strokeDasharray="4 9"/>
        </g>
        <g className={styles.layerTwo} stroke="currentColor" strokeWidth="1.2" opacity=".52">
          <path d="M590 257 Q482 85 318 257 Q482 429 590 257Z"/>
          <path d="M590 257 Q482 125 318 257 Q482 389 590 257Z"/>
          <path d="M590 257 Q482 165 318 257 Q482 349 590 257Z"/>
          <circle cx="469" cy="257" r="46" strokeDasharray="4 9"/>
        </g>
        <circle cx="320" cy="257" r="165" stroke="currentColor" strokeDasharray="2 14" opacity=".3"/>
      </>}
      {motif === "money" && <>
        <circle cx="320" cy="260" r="190" stroke="currentColor" strokeDasharray="2 12" opacity=".27"/>
        <g className={styles.balance} stroke="currentColor" strokeWidth="1.6" opacity=".64">
          <path d="M123 175H517 M320 175V415 M271 415H369"/>
          <path d="M151 175 95 290H207L151 175ZM489 175 433 290H545L489 175Z"/>
          <circle cx="151" cy="272" r="17"/><circle cx="489" cy="272" r="17"/>
          <path d="M320 130 306 175H334L320 130Z" fill="currentColor"/>
        </g>
        <g className={styles.reflection} stroke="currentColor" opacity=".3"><path d="M240 430H400 M262 444H378 M286 458H354"/></g>
      </>}
    </svg>
  );
}

export default function BookShowcase({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const current = slides[index];
  const count = slides.length;

  useEffect(() => {
    if (!playing || hovered || focused || count < 2) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setInterval> | undefined;
    const refresh = () => {
      if (timer) clearInterval(timer);
      if (!preference.matches && !document.hidden) timer = setInterval(() => setIndex(i => (i + 1) % count), 8500);
    };
    refresh();
    document.addEventListener("visibilitychange", refresh);
    preference.addEventListener("change", refresh);
    return () => {
      if (timer) clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
      preference.removeEventListener("change", refresh);
    };
  }, [playing, hovered, focused, count, index]);

  const select = (next: number) => {
    setPlaying(false);
    setIndex((next + count) % count);
  };

  if (!current) return null;

  return (
    <section className={styles.showcase} aria-roledescription="carousel" aria-label="Featured books" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setFocused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false); }} style={{"--panel": current.background, "--accent": current.accent, "--glow": current.glow} as CSSProperties}>
      <div className={styles.shell}>
        <div key={current.title} className={styles.slide} aria-live={playing ? "off" : "polite"}>
          <div className={styles.copy}>
            <p className={styles.kicker}><span/> FROM THE AUTHOR&apos;S SHELF <span className={styles.counter}>{String(index+1).padStart(2,"0")} / {String(count).padStart(2,"0")}</span></p>
            <p className={styles.topic}>{current.topic}</p>
            <h1 className={styles.title}>{current.title}</h1>
            <div className={styles.rule}/>
            <p className={styles.thoughtLabel}>The idea behind the book</p>
            <p className={styles.tagline}>{current.tagline}</p>
            <p className={styles.message}>{current.message}</p>
            <div className={styles.actions}>
              <a href={current.url} target="_blank" rel="noopener noreferrer" className={styles.primary}>{current.linkLabel} <span aria-hidden="true">↗</span></a>
              <a href="#books" className={styles.secondary}>All books ↓</a>
            </div>
          </div>
          <div className={styles.visual}>
            <Illustration motif={current.motif}/>
            <div className={styles.frame}><div className={styles.cover}>
              <Image src={current.image} alt={current.title + " book cover"} width={480} height={720} unoptimized priority={index === 0} className={styles.book}/>
            </div></div>
            <div className={styles.stageLabel}><span>GITESH UMREY</span><span>{String(index+1).padStart(2,"0")}</span></div>
          </div>
        </div>
        <div className={styles.controls} onKeyDown={event => {
          if (event.key === "ArrowLeft") { event.preventDefault(); select(index-1); }
          if (event.key === "ArrowRight") { event.preventDefault(); select(index+1); }
        }}>
          <div className={styles.controlRow}>
            <div className={styles.arrowGroup}>
              <button type="button" onClick={() => select(index-1)} className={styles.arrow} aria-label="Previous book">←</button>
              <button type="button" onClick={() => select(index+1)} className={styles.arrow} aria-label="Next book">→</button>
              <button type="button" onClick={() => setPlaying(v => !v)} className={styles.pause} aria-label={playing ? "Pause automatic rotation" : "Resume automatic rotation"}>{playing ? "Pause" : "Play"}</button>
            </div>
            <div className={styles.dots} aria-label="Select a book">
              {slides.map((slide,i)=><button type="button" key={slide.title} aria-label={"Show " + slide.title} aria-current={i === index ? "true" : undefined} onClick={() => select(i)} className={i === index ? styles.activeDot : styles.dot}/>)}
            </div>
          </div>
          <div className={styles.shelf} aria-label="Book selection">
            {slides.map((slide,i)=><button type="button" key={slide.title} aria-current={i === index ? "true" : undefined} onClick={() => select(i)} className={i===index ? styles.selectedTile : styles.tile}>
              <Image src={slide.image} alt="" width={72} height={108} unoptimized className={styles.thumb}/>
              <span>{slide.title}</span>
            </button>)}
          </div>
        </div>
      </div>
    </section>
  );
}
