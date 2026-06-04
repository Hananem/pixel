'use client';

import { useEffect, useRef } from 'react';

const FONT: Record<string, number[][]> = {
  'A': [[0,1,1,1,0],[1,0,0,0,1],[1,1,1,1,1],[1,0,0,0,1],[1,0,0,0,1]],
  'B': [[1,1,1,1,0],[1,0,0,0,1],[1,1,1,1,0],[1,0,0,0,1],[1,1,1,1,0]],
  'C': [[0,1,1,1,0],[1,0,0,0,0],[1,0,0,0,0],[1,0,0,0,0],[0,1,1,1,0]],
  'D': [[1,1,1,0,0],[1,0,0,1,0],[1,0,0,0,1],[1,0,0,1,0],[1,1,1,0,0]],
  'E': [[1,1,1,1,1],[1,0,0,0,0],[1,1,1,1,0],[1,0,0,0,0],[1,1,1,1,1]],
  'F': [[1,1,1,1,1],[1,0,0,0,0],[1,1,1,1,0],[1,0,0,0,0],[1,0,0,0,0]],
  'G': [[0,1,1,1,0],[1,0,0,0,0],[1,0,1,1,1],[1,0,0,0,1],[0,1,1,1,0]],
  'H': [[1,0,0,0,1],[1,0,0,0,1],[1,1,1,1,1],[1,0,0,0,1],[1,0,0,0,1]],
  'I': [[1,1,1,1,1],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0],[1,1,1,1,1]],
  'J': [[0,0,0,0,1],[0,0,0,0,1],[0,0,0,0,1],[1,0,0,0,1],[0,1,1,1,0]],
  'K': [[1,0,0,0,1],[1,0,0,1,0],[1,1,1,0,0],[1,0,0,1,0],[1,0,0,0,1]],
  'L': [[1,0,0,0,0],[1,0,0,0,0],[1,0,0,0,0],[1,0,0,0,0],[1,1,1,1,1]],
  'M': [[1,0,0,0,1],[1,1,0,1,1],[1,0,1,0,1],[1,0,0,0,1],[1,0,0,0,1]],
  'N': [[1,0,0,0,1],[1,1,0,0,1],[1,0,1,0,1],[1,0,0,1,1],[1,0,0,0,1]],
  'O': [[0,1,1,1,0],[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[0,1,1,1,0]],
  'P': [[1,1,1,1,0],[1,0,0,0,1],[1,1,1,1,0],[1,0,0,0,0],[1,0,0,0,0]],
  'R': [[1,1,1,1,0],[1,0,0,0,1],[1,1,1,1,0],[1,0,1,0,0],[1,0,0,1,0]],
  'S': [[0,1,1,1,0],[1,0,0,0,0],[0,1,1,1,0],[0,0,0,0,1],[1,1,1,1,0]],
  'T': [[1,1,1,1,1],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0]],
  'U': [[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[0,1,1,1,0]],
  'V': [[1,0,0,0,1],[1,0,0,0,1],[0,1,0,1,0],[0,1,0,1,0],[0,0,1,0,0]],
  'W': [[1,0,0,0,1],[1,0,0,0,1],[1,0,1,0,1],[1,1,0,1,1],[1,0,0,0,1]],
  'X': [[1,0,0,0,1],[0,1,0,1,0],[0,0,1,0,0],[0,1,0,1,0],[1,0,0,0,1]],
  'Y': [[1,0,0,0,1],[0,1,0,1,0],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0]],
  'Z': [[1,1,1,1,1],[0,0,0,1,0],[0,0,1,0,0],[0,1,0,0,0],[1,1,1,1,1]],
  '!': [[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0],[0,0,0,0,0],[0,0,1,0,0]],
  ' ': [[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],
};

const CELL = 5;
const GAP = 1;

function PixelText({ text, color }: { text: string; color: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d')!;
    const chars = [...text.toUpperCase()];

    const totalW = chars.reduce((acc, ch) => {
      const p = FONT[ch] ?? FONT[' '];
      return acc + p[0].length * (CELL + GAP) + GAP * 2;
    }, 0);

    canvas.width = totalW;
    canvas.height = 5 * (CELL + GAP);

    let x = 0;

    for (const ch of chars) {
      const pattern = FONT[ch] ?? FONT[' '];
      const cw = pattern[0].length;

      for (let r = 0; r < pattern.length; r++) {
        for (let c = 0; c < cw; c++) {
          if (pattern[r][c]) {
            ctx.fillStyle = color;
            ctx.fillRect(
              x + c * (CELL + GAP),
              r * (CELL + GAP),
              CELL,
              CELL
            );
          }
        }
      }

      x += cw * (CELL + GAP) + GAP * 2;
    }
  }, [text, color]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        imageRendering: 'pixelated',
        maxWidth: '100%',
      }}
    />
  );
}

const steps = [
  {
    number: '01',
    title: 'REGISTER',
    desc: 'Sign up for your preferred workshop session online in seconds.',
  },
  {
    number: '02',
    title: 'ARRIVE',
    desc: 'Come to the studio. All tools and materials are ready for you.',
  },
  {
    number: '03',
    title: 'CREATE',
    desc: 'Follow the guide and build your pixel art piece step by step.',
  },
  {
    number: '04',
    title: 'TAKE HOME',
    desc: 'Your finished pixel artwork is yours to keep forever.',
  },
];

export default function HowItWorks() {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
          }
        });
      },
      { threshold: 0.15 }
    );

    cardRefs.current.forEach((el) => el && observer.observe(el));

    return () => observer.disconnect();
  }, []);

 useEffect(() => {
  const style = document.createElement('style');

  style.innerHTML = `
    @keyframes moveLeft {
      from { transform: translateX(0); }
      to { transform: translateX(-50%); }
    }

    @keyframes moveRight {
      from { transform: translateX(-50%); }
      to { transform: translateX(0); }
    }
  `;

  document.head.appendChild(style);

  return () => {
    document.head.removeChild(style);
  };
}, []);

  return (
    <section
      style={{
        background: "#FFFBEF",
        fontFamily: 'monospace',
      }}
    >
      <div style={{ padding: '100px 24px 80px' }}>
        <div
          style={{
            textAlign: 'center',
            marginBottom: 70,
          }}
        >
          <div
            style={{
              marginBottom: 24,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <PixelText text="HOW IT WORKS" color="#521a9c" />
          </div>

          <p
            style={{
              color: 'rgba(82, 26, 156, 0.65)',
              fontSize: 12,
              letterSpacing: 4,
              textTransform: 'uppercase',
              fontWeight: 'bold',
            }}
          >
            4 simple steps to your pixel masterpiece
          </p>
        </div>

{/* VIDEO SECTION */}

<div
  style={{
    position: 'relative',
    height: 420,
    marginBottom: 100,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  }}
>
  {/* STRIPE 1 */}
  <div
    style={{
      position: 'absolute',
      width: '160%',
      height: 52,
      background: '#521a9c',
      top: '48%',
      left: '-30%',
      transform: 'rotate(-6deg)',
      overflow: 'hidden',
      zIndex: 1,
    }}
  >
    <div
      style={{
        display: 'flex',
        width: 'max-content',
        height: '100%',
        alignItems: 'center',
        animation: 'moveLeft 80s linear infinite',
      }}
    >
      {[...Array(30)].map((_, i) => (
        <span
          key={i}
          style={{
            color: '#f0ead8',
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: 3,
            whiteSpace: 'nowrap',
            marginRight: 50,
          }}
        >
          PIXEL ✦ CREATE ✦ DESIGN ✦ BUILD ✦ WORKSHOP ✦
        </span>
      ))}
    </div>
  </div>

  {/* STRIPE 2 */}
  <div
    style={{
      position: 'absolute',
      width: '160%',
      height: 52,
      background: '#521a9c',
      top: '48%',
      left: '-30%',
      transform: 'rotate(6deg)',
      overflow: 'hidden',
      zIndex: 1,
    }}
  >
    <div
      style={{
        display: 'flex',
        width: 'max-content',
        height: '100%',
        alignItems: 'center',
        animation: 'moveRight 80s linear infinite',
      }}
    >
      {[...Array(30)].map((_, i) => (
        <span
          key={i}
          style={{
            color: '#f0ead8',
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: 3,
            whiteSpace: 'nowrap',
            marginRight: 50,
          }}
        >
          REGISTER ✦ CREATE ✦ TAKE HOME ✦ PIXEL ART ✦
        </span>
      ))}
    </div>
  </div>

  {/* VIDEO */}
  <video
    autoPlay
    muted
    loop
    playsInline
   style={{
  position: 'relative',
  zIndex: 3,
  width: '100%',
  maxWidth: 520,
  display: 'block',
  borderRadius: 16,
}}
  >
    <source src="/video.mp4" type="video/mp4" />
  </video>
</div>

        {/* CARDS */}

        <div
          style={{
            display: 'grid',
            gridTemplateColumns:
              'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 24,
            maxWidth: 1100,
            margin: '0 auto',
          }}
        >
          {steps.map((step, i) => (
            <div
              key={i}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              style={{
                position: 'relative',
                background: 'transparent',
                padding: '40px 28px 32px',
                opacity: 0,
                transform: 'translateY(30px)',
                transition: `opacity .5s ease ${i * 0.12}s, transform .5s ease ${i * 0.12}s`,
                border: '4px dashed #521a9c',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 16,
                  right: 20,
                }}
              >
                <PixelText text={step.number} color="#521a9c" />
              </div>

              <div
                style={{
                  display: 'flex',
                  gap: 3,
                  marginBottom: 24,
                  marginTop: 4,
                }}
              >
                {[...Array(6)].map((_, j) => (
                  <div
                    key={j}
                    style={{
                      width: 4,
                      height: 4,
                      background:
                        j < 2
                          ? '#521a9c'
                          : 'rgba(82,26,156,.15)',
                    }}
                  />
                ))}
              </div>

              <div style={{ marginBottom: 16 }}>
                <PixelText text={step.title} color="#521a9c" />
              </div>

              <p
                style={{
                  color: 'rgba(82, 26, 156, 0.85)',
                  fontSize: 13,
                  lineHeight: 1.8,
                  letterSpacing: 0.5,
                  marginTop: 16,
                }}
              >
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}