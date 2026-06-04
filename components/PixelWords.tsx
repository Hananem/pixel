"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const WORDS = [
  { text: "ART",     color: [224, 90,  43]  as [number,number,number], anchor: { cx: 0.25, cy: 0.28 } },
  { text: "DRAW",    color: [74,  158, 221] as [number,number,number], anchor: { cx: 0.72, cy: 0.22 } },
  { text: "COLOR",   color: [196, 79,  212] as [number,number,number], anchor: { cx: 0.5,  cy: 0.55 } },
  { text: "CREATE",  color: [46,  201, 138] as [number,number,number], anchor: { cx: 0.18, cy: 0.75 } },
  { text: "IMAGINE", color: [240, 192, 64]  as [number,number,number], anchor: { cx: 0.72, cy: 0.78 } },
];

const FONT: Record<string, string[]> = {
  A:['010','101','111','101','101'],
  R:['110','101','110','101','101'],
  T:['111','010','010','010','010'],
  D:['110','101','101','101','110'],
  W:['101','101','111','101','101'],
  C:['011','100','100','100','011'],
  O:['010','101','101','101','010'],
  L:['100','100','100','100','111'],
  E:['111','100','110','100','111'],
  I:['111','010','010','010','111'],
  G:['011','100','111','101','011'],
  N:['101','111','101','101','101'],
  M:['101','111','101','101','101'],
  S:['011','100','010','001','110'],
  P:['110','101','110','100','100'],
};

const CELL = 8, GAP = 2, STEP = CELL + GAP;

interface Pixel {
  x: number; y: number;
  r: number; g: number; b: number;
  alpha: number; _dying: boolean;
}

export default function PixelWords() {
  const stageRef  = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef  = useRef<{
    pixels: Pixel[];
    activePixels: Pixel[];
    prevCX: number;
    prevCY: number;
    rafId: number;
  }>({ pixels: [], activePixels: [], prevCX: 0, prevCY: 0, rafId: 0 });

  function getWordTargets(word: string, cx: number, cy: number) {
    const LW=3, LH=5, LGAP=1;
    const totalW = word.length*(LW+LGAP)-LGAP;
    const targets: {x:number; y:number}[] = [];
    for (let li=0; li<word.length; li++) {
      const letter = FONT[word[li]];
      if (!letter) continue;
      const offC = li*(LW+LGAP);
      for (let r=0; r<LH; r++) {
        for (let c=0; c<LW; c++) {
          if (letter[r][c]==='1') {
            targets.push({
              x: cx - (totalW/2)*STEP + (offC+c)*STEP + CELL/2,
              y: cy - (LH/2)*STEP + r*STEP + CELL/2,
            });
          }
        }
      }
    }
    return targets;
  }

  function morphTo(
    wordObj: typeof WORDS[0],
    W: number, H: number,
    onDone: () => void
  ) {
    const s = stateRef.current;
    const [tr,tg,tb] = wordObj.color;
    const cx = wordObj.anchor.cx * W;
    const cy = wordObj.anchor.cy * H;
    const targets = getWordTargets(wordObj.text, cx, cy);
    const needed  = targets.length;

    const excess = s.activePixels.splice(needed);
    excess.forEach(p => {
      p._dying = true;
      gsap.to(p, {
        x: cx + (Math.random()-0.5)*W*0.8,
        y: cy + (Math.random()-0.5)*H*0.8,
        alpha: 0,
        duration: 0.45 + Math.random()*0.25,
        ease: 'power2.in',
        onComplete: () => { s.pixels.splice(s.pixels.indexOf(p),1); }
      });
    });

    while (s.activePixels.length < needed) {
      const p: Pixel = {
        x: s.prevCX + (Math.random()-0.5)*120,
        y: s.prevCY + (Math.random()-0.5)*80,
        r:tr, g:tg, b:tb, alpha:0, _dying:false
      };
      s.pixels.push(p);
      s.activePixels.push(p);
    }

    let done = 0;
    const total = s.activePixels.length;
    s.activePixels.forEach((p, i) => {
      const t = targets[i];
      p.r=tr; p.g=tg; p.b=tb;
      gsap.to(p, {
        x: t.x, y: t.y, alpha:1,
        duration: 0.65 + Math.random()*0.45,
        delay:    Math.random()*0.35,
        ease:     'expo.out',
        onComplete: () => { if(++done === total) onDone(); }
      });
    });

    s.prevCX = cx;
    s.prevCY = cy;
  }

  useEffect(() => {
    const canvas = canvasRef.current!;
    const stage  = stageRef.current!;
    const ctx    = canvas.getContext('2d')!;
    const s      = stateRef.current;

    let W = stage.offsetWidth;
    let H = stage.offsetHeight;
    canvas.width = W; canvas.height = H;
    s.prevCX = W/2; s.prevCY = H/2;

    function draw() {
      ctx.clearRect(0,0,W,H);
      ctx.fillStyle='rgba(255,255,255,0.035)';
      for(let y=CELL/2; y<H; y+=STEP)
        for(let x=CELL/2; x<W; x+=STEP){
          ctx.beginPath(); ctx.arc(x,y,0.8,0,Math.PI*2); ctx.fill();
        }
      s.pixels.forEach(p=>{
        if(p.alpha<0.01) return;
        ctx.fillStyle=`rgba(${p.r},${p.g},${p.b},${p.alpha})`;
        ctx.beginPath();
        ctx.roundRect(p.x-CELL/2, p.y-CELL/2, CELL, CELL, 2);
        ctx.fill();
      });
      s.rafId = requestAnimationFrame(draw);
    }
    draw();

    let i = 0;
    function next() {
      morphTo(WORDS[i % WORDS.length], W, H, () => {
        i++;
        setTimeout(next, 1800);
      });
    }
    const t = setTimeout(next, 300);

    return () => {
      clearTimeout(t);
      cancelAnimationFrame(s.rafId);
    };
  }, []);

  return (
    <div className="mt-10 flex flex-col items-center w-full min-h-screen gap-6 bg-[#1a56db]">
     <div className="text-center max-w-2xl mt-20">
<h2
  className="text-8xl font-semibold"
  style={{ fontFamily: "'GokenDemo-Bold', sans-serif", color: "#f4f6f9", marginTop: "2rem" }}
>
  Creativity Matters
</h2>


  <p className="mt-6 text-lg leading-relaxed text-[#f4f6f9]">
    We believe creativity deserves space to grow. Our workshops are designed
    to bring people together, explore new skills, and turn simple moments into
    meaningful experiences filled with imagination and joy.
  </p>
</div>
      <section
        ref={stageRef}
        className="relative w-[600px] overflow-hidden mt-22"
        style={{ height: 420, background: "#0a0a0a", borderRadius: 16 }}
      >
        <canvas ref={canvasRef} className="absolute inset-0" />
      </section>
    </div>
  );
}