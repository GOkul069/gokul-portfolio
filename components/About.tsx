"use client";
import { useEffect, useRef, useState } from "react";
import { MapPin, Mail, Github, Linkedin, BarChart2, BookOpen, Star } from "lucide-react";

const stats = [
  { value: "4+", label: "Years Exp" },
  { value: "1B+", label: "Records" },
  { value: "$580M+", label: "Governed" },
  { value: "96%", label: "Time Saved" },
];

const education = [
  {
    school: "University of Cincinnati",
    college: "Carl H. Lindner School of Business",
    degree: "Master's in Business Analytics",
    period: "Aug 2025 – May 2026",
    gpa: "3.8",
    location: "Cincinnati, OH",
    current: true,
  },
  {
    school: "Acharya Institute of Technology, VTU",
    college: "",
    degree: "B.E. Information Science",
    period: "Aug 2019 – May 2023",
    gpa: "3.9",
    location: "Bangalore, India",
    current: false,
  },
];

const links = [
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/gokulreddy06/" },
  { icon: Github, label: "GitHub", href: "https://github.com/GOkul069" },
  { icon: BarChart2, label: "Tableau", href: "https://public.tableau.com/app/profile/gokul.reddy.girish.kumar/vizzes" },
  { icon: BookOpen, label: "Medium", href: "https://medium.com/@mailtogokulreddy" },
  { icon: Star, label: "RPubs", href: "https://rpubs.com/gokul06" },
  { icon: Mail, label: "Email", href: "mailto:gokuljobs50@gmail.com" },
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

export default function About() {
  const { ref, visible } = useInView();

  return (
    <section
      id="about"
      className="bg-white text-black py-16 md:py-24 relative w-full selection:bg-[#CCFF00] selection:text-black"
    >
      <div ref={ref} className="max-w-6xl mx-auto px-6 md:px-10">

        {/* Section label */}
        <p className="text-[#0038FF] font-mono text-xs tracking-widest uppercase mb-4 font-bold">
          // 01. About
        </p>

        {/* Big header */}
        <h2
          className={`text-[clamp(3.5rem,10vw,110px)] font-black uppercase leading-none tracking-tighter mb-10 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ fontFamily: '"Arial Black", Impact, sans-serif' }}
        >
          WHO I AM
        </h2>

        {/* Stats row */}
        <div className={`flex flex-wrap gap-3 mb-12 transition-all duration-700 delay-100 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-[#CCFF00] text-black font-black px-6 py-3 rounded-full flex flex-col items-center leading-none hover:scale-105 transition-transform duration-200 cursor-default"
            >
              <span className="text-2xl md:text-3xl" style={{ fontFamily: '"Arial Black", Impact, sans-serif' }}>
                {s.value}
              </span>
              <span className="text-[10px] uppercase tracking-wider mt-1 font-bold opacity-70">
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* Two-column */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Left – Bio + links */}
          <div className={`space-y-6 transition-all duration-700 delay-150 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
            <p className="text-lg text-black/70 leading-relaxed">
              I&apos;m a{" "}
              <span className="font-black text-[#0038FF]">Data-focused Business Systems Analyst</span>{" "}
              with 4+ years bridging the gap between raw data and real business value — translating stakeholder needs into governed, scalable data solutions.
            </p>
            <p className="text-lg text-black/70 leading-relaxed">
              My work spans{" "}
              <span className="font-black text-[#0038FF]">source-to-target mapping, ETL validation, data quality rules,</span>{" "}
              and stakeholder-driven analytics — ensuring accuracy, lineage traceability, and business alignment at enterprise scale.
            </p>

            <div className="flex flex-wrap gap-2 text-sm text-black/50">
              <span className="flex items-center gap-1"><MapPin size={13} className="text-[#0038FF]" /> Cincinnati, OH · open to relocate</span>
              <span className="flex items-center gap-1"><Mail size={13} className="text-[#0038FF]" /> gokuljobs50@gmail.com</span>
            </div>

            {/* Social links */}
            <div className="flex flex-wrap gap-2 pt-2">
              {links.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-full border-2 border-black text-black text-xs font-bold hover:bg-[#0038FF] hover:text-white hover:border-[#0038FF] transition-all duration-200"
                >
                  <Icon size={13} />
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Right – Education */}
          <div className={`space-y-4 transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
            <p className="text-[#0038FF] font-mono text-xs tracking-widest uppercase font-bold mb-4">
              Education
            </p>
            {education.map((edu, i) => (
              <div
                key={i}
                className="bg-[#F8F9FA] rounded-[2rem] p-6 border border-gray-100 hover:border-[#0038FF]/30 hover:shadow-lg transition-all duration-300 relative overflow-hidden group"
              >
                {/* Blue accent bar */}
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0038FF] rounded-l-[2rem] group-hover:w-2 transition-all duration-300" />
                <div className="pl-3">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className="font-black text-black text-sm leading-tight">{edu.school}</h4>
                    {edu.current && (
                      <span className="text-[9px] px-2 py-0.5 bg-[#CCFF00] text-black font-black rounded-full whitespace-nowrap">
                        CURRENT
                      </span>
                    )}
                  </div>
                  {edu.college && <p className="text-black/40 text-xs mb-1">{edu.college}</p>}
                  <p className="text-[#0038FF] font-bold text-sm">{edu.degree}</p>
                  <div className="flex gap-3 mt-2 text-xs text-black/40 font-mono">
                    <span>{edu.period}</span>
                    <span className="font-bold text-black/60">GPA {edu.gpa}</span>
                    <span className="flex items-center gap-1"><MapPin size={9} />{edu.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
