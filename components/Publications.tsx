"use client";
import { useEffect, useRef, useState } from "react";
import { BookOpen, ExternalLink } from "lucide-react";

const writingLinks = [
  {
    platform: "MEDIUM",
    description: "Articles on data analytics, ML, and business intelligence.",
    href: "https://medium.com/@mailtogokulreddy",
  },
  {
    platform: "RPUBS",
    description: "R-based statistical analyses and data explorations.",
    href: "https://rpubs.com/gokul06",
  },
];

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

export default function Publications() {
  const { ref, visible } = useInView();

  return (
    <section
      id="publications"
      className="bg-white text-black py-16 md:py-24 relative rounded-t-[2.5rem] md:rounded-t-[3.5rem] -mt-8 shadow-[0_-20px_50px_rgba(0,0,0,0.15)] z-40 selection:bg-[#CCFF00] selection:text-black"
    >
      <div ref={ref} className="max-w-6xl mx-auto px-6 md:px-10">

        {/* Label */}
        <p className="text-[#0038FF] font-mono text-xs tracking-widest uppercase mb-4 font-bold">
          // 05. Publications
        </p>

        {/* Big header */}
        <h2
          className={`text-[clamp(3.5rem,10vw,110px)] font-black uppercase leading-none tracking-tighter mb-12 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ fontFamily: '"Arial Black", Impact, sans-serif' }}
        >
          RESEARCH<br className="hidden md:block" /> &amp; WRITING
        </h2>

        {/* Main research paper */}
        <div
          className={`bg-[#F8F9FA] rounded-[2rem] border-2 border-gray-100 hover:border-[#0038FF]/30 overflow-hidden mb-8 transition-all duration-700 delay-100 group ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="flex flex-col md:flex-row">
            {/* Left accent */}
            <div className="bg-[#0038FF] md:w-2 w-full h-2 md:h-auto rounded-t-[2rem] md:rounded-l-[2rem] md:rounded-tr-none flex-shrink-0" />

            <div className="p-8 flex-1">
              <div className="flex items-start gap-5">
                {/* Icon */}
                <div className="shrink-0 w-14 h-14 bg-[#CCFF00] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <BookOpen size={24} className="text-black" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap mb-2">
                    <span className="text-[10px] px-3 py-1 bg-[#0038FF] text-white font-black rounded-full uppercase tracking-wider">
                      Research Paper · 2023
                    </span>
                    <span className="text-[10px] px-3 py-1 bg-[#CCFF00] text-black font-black rounded-full">
                      IJNRD2305598
                    </span>
                  </div>
                  <h3
                    className="text-black font-black text-xl md:text-2xl leading-tight mb-2"
                    style={{ fontFamily: '"Arial Black", Impact, sans-serif' }}
                  >
                    AI-BASED HEALTHCARE CHATBOT USING NLP AND PATTERN MATCHING
                  </h3>
                  <p className="text-[#0038FF] font-bold text-sm mb-3">
                    International Journal of Novel Research and Development (IJNRD)
                  </p>
                  <p className="text-black/60 text-sm leading-relaxed mb-4">
                    Co-authored research on an intelligent healthcare chatbot leveraging Natural Language Processing and pattern-matching algorithms — enabling automated patient interactions, symptom triage, and healthcare guidance via AI-driven conversation flows.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {["NLP", "Pattern Matching", "Healthcare AI", "Chatbot", "Machine Learning"].map((t) => (
                      <span key={t} className="text-[11px] px-3 py-1 bg-[#0038FF] text-white rounded-full font-bold">
                        {t}
                      </span>
                    ))}
                  </div>
                  <a
                    href="https://www.ijnrd.org/papers/IJNRD2305598.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border-2 border-[#0038FF] text-[#0038FF] text-sm font-bold hover:bg-[#0038FF] hover:text-white transition-all duration-200"
                  >
                    View Paper <ExternalLink size={13} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Writing platforms */}
        <div className={`grid sm:grid-cols-2 gap-4 transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {writingLinks.map(({ platform, description, href }) => (
            <a
              key={platform}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#F8F9FA] rounded-[2rem] p-6 border-2 border-gray-100 hover:border-[#0038FF] hover:-translate-y-1 transition-all duration-300 flex items-center gap-4"
            >
              <div className="shrink-0 w-12 h-12 bg-[#0038FF] rounded-2xl flex items-center justify-center group-hover:bg-[#CCFF00] transition-colors duration-300">
                <BookOpen size={18} className="text-white group-hover:text-black transition-colors duration-300" />
              </div>
              <div>
                <h4
                  className="text-black font-black text-lg mb-1 tracking-tight"
                  style={{ fontFamily: '"Arial Black", Impact, sans-serif' }}
                >
                  {platform}
                </h4>
                <p className="text-black/50 text-xs">{description}</p>
              </div>
              <ExternalLink size={14} className="text-[#0038FF] ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
