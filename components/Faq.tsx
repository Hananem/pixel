
"use client";

import { useState } from "react";
import { Black_Ops_One } from "next/font/google";

const blackOpsOne = Black_Ops_One({
  weight: "400",
  subsets: ["latin"],
});

const faqs = [
  {
    question: "What is a Pixel Beads Workshop?",
    answer:
      "Our Pixel Beads Workshop is a creative hands-on experience where participants design and create pixel-style artwork using colorful beads.",
  },
  {
    question: "Who can join the workshop?",
    answer:
      "Our workshops are suitable for children, teenagers, and adults. No prior experience is required.",
  },
  {
    question: "How long does a workshop session last?",
    answer:
      "Most workshop sessions last between 1 and 3 hours depending on the chosen design.",
  },
  {
    question: "Are all materials provided?",
    answer:
      "Yes. We provide all necessary materials, including beads, templates, tools, and guidance.",
  },
  {
    question: "Can I take my artwork home?",
    answer:
      "Absolutely! Every participant gets to keep the pixel artwork they create.",
  },
  {
    question: "Can I create my own custom design?",
    answer:
      "Yes. We offer custom design options for participants who want to create personalized artwork.",
  },
  {
    question: "Is the workshop suitable for group events?",
    answer:
      "Yes. We organize workshops for schools, companies, birthdays, and private events.",
  },
  {
    question: "How do I book a workshop?",
    answer:
      "You can book through our website, contact form, email, or by contacting our team directly.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      className="relative min-h-screen py-32 px-8"
      style={{
        backgroundColor: "#FFF8FA",
        backgroundImage: `
          linear-gradient(#F9E4EC 1px, transparent 1px),
          linear-gradient(90deg, #F9E4EC 1px, transparent 1px)
        `,
        backgroundSize: "40px 40px",
      }}
    >
      <div className="max-w-2xl mx-auto px-6 md:px-0">
        {/* Title */}
        <div className="flex justify-center mb-16">
      
<h2
  className={`${blackOpsOne.className} text-5xl md:text-6xl uppercase tracking-wider`}
  style={{
    color: "#000000",
    WebkitTextStroke: "2px #F6C1D0",
    padding: "20px 40px",
  }}
>
  Frequently Asked Questions
</h2>


        </div>

        {/* FAQ Items */}
       <div className="max-w-[540px] px-8" style={{ marginLeft: "32px"}}>
  {faqs.map((faq, index) => (
    <div key={index} className="py-[10px] mb-4">
      <button
        onClick={() =>
          setOpenIndex(openIndex === index ? null : index)
        }
        className="w-full text-left py-10 flex items-center justify-between gap-6"
      >
        <span className="text-black  text-xl md:text-2xl" style={{ marginBottom: "32px"}}>
          {faq.question}
        </span>

        <span className="text-black text-3xl font-bold shrink-0">
          {openIndex === index ? "−" : "+"}
        </span>
      </button>

      {openIndex === index && (
        <div
          className="text-black leading-relaxed text-lg"
          style={{
            backgroundColor: "#D86A93",
            padding: "24px",       // الـ padding الذي كان p-6
            marginBottom: "32px"   // الـ margin الذي كان mb-8
          }}
        >
          {faq.answer}
        </div>
      )}

      {index !== faqs.length - 1 && (
        <div className="w-full h-[3px] bg-black opacity-90"></div>
      )}
    </div>
  ))}
</div>
      </div>
    </section>
  );
}

