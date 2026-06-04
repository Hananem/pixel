"use client";

import { useEffect, useMemo } from "react";
import gsap from "gsap";
import PixelGrid from '@/components/PixelGrid';
import PixelWords from '@/components/PixelWords';
import HowItWorks from "@/components/HowItWorks";
import FaqSection from "@/components/Faq";
import AboutSection from "@/components/AboutSection";
import Services from "@/components/Services";
import { Fredoka } from "next/font/google";

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});
export default function Hero() {
  const pixels = useMemo(() => Array.from({ length: 1800 }), []);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.from(".hero-title", {
      opacity: 0,
      scale: 0.8,
      duration: 1.2,
      ease: "power3.out",
    });

    const shades = [
      "#1d4ed8",
      "#2563eb",
      "#3b82f6",
      "#60a5fa",
    ];

   const allPixels = gsap.utils.toArray<HTMLElement>(".pixel");

    allPixels.forEach((pixel) => {
      const shouldFill = Math.random() > 0.15;

      if (shouldFill) {
        gsap.to(pixel, {
          backgroundColor:
            shades[Math.floor(Math.random() * shades.length)],
          duration: 0.15,
          delay: 1 + Math.random() * 1.5,
        });
      }
    });

    gsap.to(".empty-pixel", {
      opacity: 0.4,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: {
        each: 0.05,
        from: "random",
      },
    });
  }, []);

  return (
    <>
 <section
  className="relative flex flex-col items-center justify-center min-h-screen"
  style={{ background: "#FFFBEF" }}
>
 <h1
  className="migo-font"
  style={{
    fontSize: "clamp(8rem, 20vw, 16rem)",
    lineHeight: 1,
  }}
>
  <span style={{ color: "#EAE09C" }}>M</span>
  <span style={{ color: "#B9CDE3" }}>I</span>
  <span style={{ color: "#C6A6E2" }}>G</span>
  <span style={{ color: "#899D8B" }}>O</span>
</h1>

<p
  className={fredoka.className}
  style={{
    marginTop: "22px",
    fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
    fontWeight: 500,
    letterSpacing: "0.35em",
    textTransform: "uppercase",
    color: "#395141",
  }}
>
  Craft Lab
</p>
</section>
      <AboutSection />

      <Services />
      <HowItWorks />
      <PixelWords />

      <FaqSection />
      <PixelGrid />

    </>
  );
}