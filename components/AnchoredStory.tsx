"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const COLORS: [string, string][] = [
  ["#c84b31", "#2c2c54"],
  ["#1b6ca8", "#16213e"],
  ["#7d3c98", "#d7bde2"],
  ["#1e8449", "#a9dfbf"],
  ["#b7950b", "#1a1a2e"],
];

const BIG_W = 90;
const BIG_H = 120;

export default function AnchoredStory() {
  const stageRef  = useRef<HTMLDivElement>(null);
  const textRef   = useRef<HTMLDivElement>(null);
  const replayRef = useRef<HTMLButtonElement>(null);
  const cardsRef  = useRef<HTMLDivElement[]>([]);

  function getScatterPos(i: number) {
    const sw = stageRef.current!.offsetWidth;
    const sh = stageRef.current!.offsetHeight;
    const spread = [
      { left: -BIG_W - 20,        top: -BIG_H - 20 },
      { left: sw + 20,             top: -BIG_H - 20 },
      { left: -BIG_W - 20,        top: sh + 20      },
      { left: sw + 20,             top: sh + 20      },
      { left: sw / 2 - BIG_W / 2, top: -BIG_H - 40  },
    ];
    return spread[i];
  }

  function getRowPositions() {
    const sw  = stageRef.current!.offsetWidth;
    const sh  = stageRef.current!.offsetHeight;
    const gap = 14;
    const total = COLORS.length * BIG_W + (COLORS.length - 1) * gap;
    return COLORS.map((_, i) => ({
      left: (sw - total) / 2 + i * (BIG_W + gap),
      top:  (sh - BIG_H) / 2,
    }));
  }

  function runAnimation() {
    const cards     = cardsRef.current;
    const textLayer = textRef.current!;
    const replayBtn = replayRef.current!;

    gsap.set(replayBtn, { opacity: 0 });
    gsap.set(textLayer, { opacity: 0 });

    cards.forEach((card, i) => {
      const sp = getScatterPos(i);
      gsap.set(card, {
        left:            sp.left,
        top:             sp.top,
        width:           BIG_W,
        height:          BIG_H,
        scaleX:          1,
        scaleY:          1,
        rotation:        (i % 2 === 0 ? 1 : -1) * (8 + i * 4),
        opacity:         0,
        borderRadius:    10,
        transformOrigin: "top left",
      });
    });

    const tl = gsap.timeline();
    const rowPos = getRowPositions();

    // Phase 1 — scatter → row
    tl.to(cards, { opacity: 1, duration: 0.01, stagger: 0.08 }, 0);
    tl.to(cards, {
      left:     (i) => rowPos[i].left,
      top:      (i) => rowPos[i].top,
      rotation: 0,
      duration: 1.0,
      stagger:  0.09,
      ease:     "power4.out",
    }, 0.05);

    // Phase 2 — cards fly into placeholders, then text fades in
    tl.call(() => {
      const sr = stageRef.current!.getBoundingClientRect();

      cards.forEach((card, i) => {
        const ph = document.getElementById(`ph${i}`);
        if (!ph) return;
        const phRect = ph.getBoundingClientRect();
        gsap.to(card, {
          left:         phRect.left - sr.left,
          top:          phRect.top  - sr.top,
          scaleX:       phRect.width  / BIG_W,
          scaleY:       phRect.height / BIG_H,
          borderRadius: 7,
          duration:     1.05,
          delay:        0.25 + i * 0.09,
          ease:         "expo.inOut",
        });
      });

      // Text fades in only after last card settles
      const textDelay = 0.25 + (cards.length - 1) * 0.09 + 1.05;
      gsap.to(textLayer, {
        opacity:  1,
        duration: 1.4,
        ease:     "power1.inOut",
        delay:    textDelay,
      });

      gsap.to(replayBtn, {
        opacity:  1,
        duration: 0.4,
        delay:    textDelay + 1.4,
      });
    }, [], 1.3);
  }

  function handleReplay() {
    const cards = cardsRef.current;
    gsap.killTweensOf([textRef.current, replayRef.current, ...cards]);
    gsap.to([textRef.current, replayRef.current], { opacity: 0, duration: 0.25 });
    gsap.to(cards, {
      opacity: 0,
      duration: 0.25,
      onComplete: () => setTimeout(runAnimation, 80),
    });
  }

  useEffect(() => {
    const t = setTimeout(runAnimation, 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      ref={stageRef}
      className="relative w-full overflow-hidden"
      style={{ minHeight: 540, background: "#080808", borderRadius: 12 }}
    >
      {COLORS.map((pair, i) => (
        <div
          key={i}
          ref={(el) => { if (el) cardsRef.current[i] = el; }}
          className="absolute"
          style={{
            width: BIG_W, height: BIG_H,
            borderRadius: 10,
            border: "1px solid rgba(255,255,255,0.13)",
            background: `linear-gradient(135deg, ${pair[0]}, ${pair[1]})`,
            overflow: "hidden",
            transformOrigin: "top left",
          }}
        >
          <div style={{
            position: "absolute", width: "54%", height: "40%",
            borderRadius: "50%", background: "rgba(255,255,255,0.15)",
            top: "26%", left: "23%",
          }} />
          <div style={{
            position: "absolute", width: "30%", height: "22%",
            borderRadius: "50%", background: "rgba(255,255,255,0.08)",
            top: "64%", left: "10%",
          }} />
        </div>
      ))}

      <div
        ref={textRef}
        className="absolute inset-0 flex items-center justify-center"
        style={{ padding: "3rem", opacity: 0, pointerEvents: "none" }}
      >
        <p style={{
          textAlign:     "center",
          fontSize:      22,
          lineHeight:    2.8,
          color:         "rgba(255,255,255,0.85)",
          maxWidth:      620,
          fontFamily:    "Georgia, serif",
          letterSpacing: "0.01em",
        }}>
          Creativity is not a single moment but a journey shaped by the interplay of
          <span id="ph0" style={{ display:"inline-block", verticalAlign:"middle", width:40, height:40, borderRadius:7, margin:"0 6px" }} />
          elements within space, where images become
          <span id="ph1" style={{ display:"inline-block", verticalAlign:"middle", width:40, height:40, borderRadius:7, margin:"0 6px" }} />
          anchors of meaning and perception shifts
          <span id="ph2" style={{ display:"inline-block", verticalAlign:"middle", width:40, height:40, borderRadius:7, margin:"0 6px" }} />
          each time they rearrange, making the experience
          <span id="ph3" style={{ display:"inline-block", verticalAlign:"middle", width:40, height:40, borderRadius:7, margin:"0 6px" }} />
          ultimately far more than mere observation
          <span id="ph4" style={{ display:"inline-block", verticalAlign:"middle", width:40, height:40, borderRadius:7, margin:"0 6px" }} />
        </p>
      </div>

      <button
        ref={replayRef}
        onClick={handleReplay}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30"
        style={{
          background:   "rgba(255,255,255,0.07)",
          border:       "0.5px solid rgba(255,255,255,0.18)",
          color:        "rgba(255,255,255,0.55)",
          padding:      "6px 22px",
          borderRadius: 20,
          fontSize:     13,
          cursor:       "pointer",
          opacity:      0,
        }}
      >
        ↺ Replay
      </button>
    </section>
  );
}