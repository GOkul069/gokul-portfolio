"use client";
import { useEffect, useRef, useState } from "react";
import { MapPin, Calendar, ChevronDown } from "lucide-react";

const experiences = [
  {
    company: "UC OFFICE OF INTERNAL AUDIT",
    role: "BI Analyst",
    period: "Jan 2026 – Present",
    location: "Cincinnati, Ohio",
    current: true,
    highlights: [
      "Gathered and translated finance stakeholder reporting needs into structured business data requirements for $800M+ financial datasets.",
      "Designed SQL data models and automated Python ETL workflows ensuring accurate source-to-target transformations.",
      "Defined Z-score anomaly detection and completeness validation rules — reducing manual review time by 96%.",
      "Partnered with IT and reporting teams to validate aggregations and dashboard outputs during UAT cycles.",
    ],
    tags: ["SQL", "Python", "ETL", "Data Modeling", "UAT"],
  },
  {
    company: "UC CENTER FOR BUSINESS ANALYTICS",
    role: "Business Analyst",
    period: "Aug 2025 – Dec 2025",
    location: "Cincinnati, Ohio",
    current: false,
    highlights: [
      "Translated operational questions into defined data elements and KPI logic across 1B+ records.",
      "Built PySpark and SQL pipelines with documented transformation rules for enterprise analytics.",
      "Conducted upstream and downstream data flow analysis to optimize maintenance scheduling.",
      "Defined validation checks to ensure metric accuracy before executive dashboard deployment.",
    ],
    tags: ["PySpark", "SQL", "KPI Logic", "Data Pipelines"],
  },
  {
    company: "MU SIGMA INC.",
    role: "Decision Scientist",
    period: "Jul 2022 – Jul 2025",
    location: "Bangalore, India",
    current: false,
    highlights: [
      "Vendor Overlap Analysis (RWD): Mapped multi-source Real World Data into standardized structures; governed Tableau dashboards for $580M+ vendor negotiations.",
      "Customer Segmentation: EDA on 1M+ records across demographic, income, and behavioral variables — identified 3 high-value segments, influencing mobile plan rollout in 10 weeks.",
      "OA Feature Store: Designed metadata governance repository across 11 teams — reduced redundant transformations by 50%.",
      "Key Driver Analysis (GAIS): Automated correlation-based driver analysis in Python with documented transformation logic.",
    ],
    tags: ["Tableau", "Python", "ANOVA", "Metadata Governance", "RWD"],
  },
  {
    company: "NEO DOCTO INC.",
    role: "Data Analyst",
    period: "Jan 2022 – Jun 2022",
    location: "Bangalore, India",
    current: false,
    highlights: [
      "Developed a Python address-verification workflow — eliminated 75% of manual effort via automated status flagging.",
      "End-to-end data cleaning, preprocessing, and correlation analysis using Pandas and NumPy.",
      "Matplotlib visualizations translating complex patterns into actionable stakeholder insights.",
    ],
    tags: ["Python", "Pandas", "NumPy", "Matplotlib"],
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

export default function Experience() {
  const { ref, visible } = useInView();
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <section
      id="experience"
      className="bg-white text-black py-16 md:py-24 relative rounded-t-[2.5rem] md:rounded-t-[3.5rem] -mt-8 shadow-[0_-20px_50px_rgba(0,0,0,0.15)] z-20 selection:bg-[#CCFF00] selection:text-black"
    >
      <div ref={ref} className="max-w-6xl mx-auto px-6 md:px-10">

        {/* Section label */}
        <p className="text-[#0038FF] font-mono text-xs tracking-widest uppercase mb-4 font-bold">
          // 03. Experience
        </p>

        {/* Big header */}
        <h2
          className={`text-[clamp(3.5rem,10vw,110px)] font-black uppercase leading-none tracking-tighter mb-12 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ fontFamily: '"Arial Black", Impact, sans-serif' }}
        >
          CAREER<br className="hidden md:block" /> TIMELINE
        </h2>

        {/* Experience cards */}
        <div className="space-y-4">
          {experiences.map((exp, i) => (
            <div
              key={i}
              className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${i * 100 + 100}ms` }}
            >
              <div
                className={`bg-[#F8F9FA] rounded-[2rem] border-2 overflow-hidden cursor-pointer transition-all duration-300 ${
                  expanded === i ? "border-[#0038FF]" : "border-gray-100 hover:border-[#0038FF]/30"
                }`}
                onClick={() => setExpanded(expanded === i ? null : i)}
              >
                {/* Card header */}
                <div className="p-6 flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    {/* Company name — large bold */}
                    <div className="flex items-center gap-3 flex-wrap mb-1">
                      <h3
                        className="font-black text-[#0038FF] text-lg md:text-xl leading-tight tracking-tight"
                        style={{ fontFamily: '"Arial Black", Impact, sans-serif' }}
                      >
                        {exp.company}
                      </h3>
                      {exp.current && (
                        <span className="text-[10px] px-3 py-1 bg-[#CCFF00] text-black font-black rounded-full whitespace-nowrap">
                          CURRENT
                        </span>
                      )}
                    </div>
                    <p className="font-bold text-black text-base mb-2">{exp.role}</p>
                    <div className="flex flex-wrap gap-3 text-xs text-black/40 font-mono">
                      <span className="flex items-center gap-1"><Calendar size={10} />{exp.period}</span>
                      <span className="flex items-center gap-1"><MapPin size={10} />{exp.location}</span>
                    </div>
                  </div>
                  <ChevronDown
                    size={20}
                    className={`text-[#0038FF] shrink-0 mt-1 transition-transform duration-300 ${expanded === i ? "rotate-180" : ""}`}
                  />
                </div>

                {/* Expanded */}
                <div className={`overflow-hidden transition-all duration-500 ${expanded === i ? "max-h-[600px]" : "max-h-0"}`}>
                  <div className="px-6 pb-6 border-t-2 border-[#0038FF]/10 pt-4 space-y-4">
                    <ul className="space-y-3">
                      {exp.highlights.map((h, j) => (
                        <li key={j} className="flex gap-3 text-black/65 text-sm leading-relaxed">
                          <span className="text-[#0038FF] font-black mt-0.5 shrink-0">▸</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] px-3 py-1 bg-[#0038FF] text-white rounded-full font-bold"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
