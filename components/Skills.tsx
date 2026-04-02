"use client";
import { useEffect, useRef, useState } from "react";
import { Database, Code2, Brain, BarChart3, Award } from "lucide-react";

const skillGroups = [
  {
    icon: Database,
    title: "DATA GOVERNANCE",
    skills: ["Data Mapping", "STTM", "ETL / ELT", "Data Modeling", "Metadata Mgmt", "Quality Validation", "Metric Definition", "Data Lineage"],
  },
  {
    icon: Code2,
    title: "PROGRAMMING",
    skills: ["SQL (t-SQL, PostgreSQL)", "Python (Pandas, NumPy)", "PySpark", "R", "VBA / Power Query", "Recursive CTEs", "Window Functions"],
  },
  {
    icon: Brain,
    title: "MACHINE LEARNING",
    skills: ["Random Forest", "XGBoost", "Naïve Bayes", "SVM", "K-Means", "KNN", "ANOVA", "Cross-Validation", "Association Rules"],
  },
  {
    icon: BarChart3,
    title: "VISUALIZATION",
    skills: ["Tableau", "Power BI", "Matplotlib", "Figma", "Mural", "Miro Board"],
  },
  {
    icon: Award,
    title: "CERTIFICATIONS",
    skills: ["Supervised ML: Regression & Classification (Coursera)", "Advanced SQL — Window & Recursive CTEs", "Revenue Trend Analysis in SQL"],
  },
];

const coreSkills = [
  { name: "SQL", level: 95 },
  { name: "Python", level: 88 },
  { name: "Tableau", level: 90 },
  { name: "Data Governance / ETL", level: 93 },
  { name: "Machine Learning", level: 80 },
  { name: "Power BI", level: 78 },
  { name: "PySpark", level: 75 },
  { name: "R", level: 72 },
];

const shadowStyle = "1px 1px 0 #001A99,2px 2px 0 #001A99,3px 3px 0 #001A99,4px 4px 0 #001A99,5px 5px 0 #001A99,6px 6px 0 #001A99";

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

export default function Skills() {
  const { ref, visible } = useInView();

  return (
    <section
      id="skills"
      className="bg-[#0038FF] text-white py-16 md:py-24 relative rounded-t-[2.5rem] md:rounded-t-[3.5rem] -mt-8 shadow-[0_-20px_50px_rgba(0,0,0,0.15)] z-10 overflow-hidden selection:bg-[#CCFF00] selection:text-black"
    >
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff15_1px,transparent_1px),linear-gradient(to_bottom,#ffffff15_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none rounded-t-[2.5rem] md:rounded-t-[3.5rem]" />

      <div ref={ref} className="relative max-w-6xl mx-auto px-6 md:px-10">

        {/* Section label */}
        <p className="text-[#CCFF00] font-mono text-xs tracking-widest uppercase mb-4 font-bold">
          // 02. Skills
        </p>

        {/* Big header */}
        <h2
          className={`text-[clamp(3.5rem,10vw,110px)] font-black uppercase leading-none tracking-tighter mb-12 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ fontFamily: '"Arial Black", Impact, sans-serif', textShadow: shadowStyle }}
        >
          TECHNICAL<br className="hidden md:block" /> ARSENAL
        </h2>

        {/* Skill bars */}
        <div className={`mb-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-[2rem] p-8 transition-all duration-700 delay-100 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-[#CCFF00] font-mono text-xs tracking-widest uppercase font-bold mb-6">
            Core Proficiency
          </p>
          <div className="grid sm:grid-cols-2 gap-5">
            {coreSkills.map((s, i) => (
              <div key={s.name} className="space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-sm text-white font-bold">{s.name}</span>
                  <span className="text-xs text-[#CCFF00] font-mono font-bold">{s.level}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#CCFF00] transition-all duration-1000 ease-out"
                    style={{ width: visible ? `${s.level}%` : "0%", transitionDelay: `${i * 80 + 200}ms` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skill group cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillGroups.map((group, i) => {
            const Icon = group.icon;
            return (
              <div
                key={group.title}
                className={`bg-white/10 backdrop-blur-sm border border-white/20 rounded-[2rem] p-6 hover:bg-white/20 hover:border-[#CCFF00]/50 transition-all duration-300 group ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                style={{ transitionDelay: `${i * 80 + 300}ms`, transition: "all 0.5s ease" }}
              >
                <div className="w-10 h-10 bg-[#CCFF00] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon size={18} className="text-black" />
                </div>
                <h3
                  className="text-white font-black text-sm mb-4 tracking-tight"
                  style={{ fontFamily: '"Arial Black", Impact, sans-serif' }}
                >
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[11px] px-2.5 py-1 bg-white/10 border border-white/20 text-white/80 rounded-full font-bold hover:bg-[#CCFF00] hover:text-black hover:border-[#CCFF00] transition-all duration-200 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
