"use client";
import { useEffect, useRef, useState } from "react";
import { ExternalLink, TrendingUp, Users, BarChart2, Database, Zap, Shield } from "lucide-react";

const shadowStyle = "1px 1px 0 #001A99,2px 2px 0 #001A99,3px 3px 0 #001A99,4px 4px 0 #001A99,5px 5px 0 #001A99,6px 6px 0 #001A99";

const projects = [
  {
    icon: TrendingUp,
    title: "Vendor Overlap Analysis (RWD)",
    company: "MU Sigma Inc.",
    metric: "$580M+",
    metricLabel: "Revenue Governed",
    description: "Mapped multi-source Real World Data into standardized reporting structures. Governed Tableau dashboards supporting $580M+ vendor negotiations through reconciled, validated datasets.",
    tags: ["Tableau", "Data Mapping", "RWD", "SQL"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
  },
  {
    icon: Users,
    title: "Customer Segmentation Analysis",
    company: "MU Sigma Inc.",
    metric: "10 wks",
    metricLabel: "Time to Rollout",
    description: "EDA on 1M+ customer records across demographic, income & behavioral variables. Identified 3 high-value segments via storyboard-driven recommendations, directly influencing a mobile plan launch.",
    tags: ["Python", "EDA", "K-Means", "Pandas"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80",
  },
  {
    icon: BarChart2,
    title: "MS Teams Performance Analysis",
    company: "MU Sigma Inc.",
    metric: "15%",
    metricLabel: "Sentiment Lift",
    description: "Identified critical performance gaps across device ecosystems using ANOVA and multivariate statistical testing. Data-driven recommendations improved user sentiment by 15%.",
    tags: ["ANOVA", "Python", "Power BI"],
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&q=80",
  },
  {
    icon: Database,
    title: "OA Feature Store",
    company: "MU Sigma Inc.",
    metric: "50%",
    metricLabel: "Redundancy Cut",
    description: "Designed centralized metadata governance repository across 11 teams. Standardized naming conventions and reusable definitions — improved discoverability and halved redundant transformations.",
    tags: ["Metadata Governance", "Data Dictionary"],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80",
  },
  {
    icon: Zap,
    title: "ETL Automation — Internal Audit",
    company: "UC Office of Internal Audit",
    metric: "96%",
    metricLabel: "Time Saved",
    description: "SQL data models and Python ETL workflows for $800M+ financial datasets. Z-score anomaly detection + completeness rules cut manual review time by 96%.",
    tags: ["SQL", "Python", "Z-Score", "UAT"],
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&q=80",
  },
  {
    icon: Shield,
    title: "Address Verification Pipeline",
    company: "Neo Docto Inc.",
    metric: "75%",
    metricLabel: "Manual Effort Eliminated",
    description: "Python workflow with automated status flagging eliminating 75% of manual verification effort. End-to-end data cleaning and Matplotlib visualizations for stakeholder reporting.",
    tags: ["Python", "Pandas", "Matplotlib", "Automation"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80",
  },
];

const externalLinks = [
  { label: "Tableau Dashboards", href: "https://public.tableau.com/app/profile/gokul.reddy.girish.kumar/vizzes" },
  { label: "GitHub", href: "https://github.com/GOkul069" },
  { label: "RPubs", href: "https://rpubs.com/gokul06" },
  { label: "Medium Articles", href: "https://medium.com/@mailtogokulreddy" },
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

export default function Projects() {
  const { ref, visible } = useInView();

  return (
    <section
      id="projects"
      className="bg-[#0038FF] text-white py-16 md:py-24 relative rounded-t-[2.5rem] md:rounded-t-[3.5rem] -mt-8 shadow-[0_-20px_50px_rgba(0,0,0,0.15)] z-30 overflow-hidden selection:bg-[#CCFF00] selection:text-black"
    >
      {/* Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff15_1px,transparent_1px),linear-gradient(to_bottom,#ffffff15_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none rounded-t-[2.5rem] md:rounded-t-[3.5rem]" />

      <div ref={ref} className="relative max-w-6xl mx-auto px-6 md:px-10">

        {/* Header */}
        <p className="text-[#CCFF00] font-mono text-xs tracking-widest uppercase mb-4 font-bold">
          // 04. Projects
        </p>
        <h2
          className={`text-[clamp(3.5rem,10vw,110px)] font-black uppercase leading-none tracking-tighter mb-4 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ fontFamily: '"Arial Black", Impact, sans-serif', textShadow: shadowStyle }}
        >
          CASE<br className="hidden md:block" /> STUDIES
        </h2>
        <p className={`text-white/60 text-lg mb-12 max-w-lg transition-all duration-700 delay-100 ${visible ? "opacity-100" : "opacity-0"}`}>
          Real problems solved with measurable business impact.
        </p>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {projects.map((project, i) => {
            const Icon = project.icon;
            return (
              <div
                key={i}
                className={`group bg-white/10 backdrop-blur-sm border border-white/20 rounded-[2rem] overflow-hidden hover:bg-white/20 hover:border-[#CCFF00]/50 hover:-translate-y-1 transition-all duration-300 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                style={{ transitionDelay: `${i * 80 + 150}ms`, transition: "all 0.5s ease" }}
              >
                {/* Image */}
                <div className="relative h-36 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60"
                  />
                  <div className="absolute inset-0 bg-[#0038FF]/60" />

                  {/* Metric badge */}
                  <div className="absolute top-3 right-3 bg-[#CCFF00] text-black rounded-2xl px-3 py-2 text-center">
                    <div className="font-black text-lg leading-none" style={{ fontFamily: '"Arial Black", Impact, sans-serif' }}>
                      {project.metric}
                    </div>
                    <div className="text-[8px] font-bold uppercase leading-none mt-0.5 opacity-70">
                      {project.metricLabel}
                    </div>
                  </div>

                  {/* Icon */}
                  <div className="absolute bottom-3 left-4 w-9 h-9 bg-white rounded-xl flex items-center justify-center">
                    <Icon size={16} className="text-[#0038FF]" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 space-y-2">
                  <h3 className="text-white font-black text-sm leading-tight" style={{ fontFamily: '"Arial Black", Impact, sans-serif' }}>
                    {project.title}
                  </h3>
                  <p className="text-[#CCFF00] font-bold text-xs">{project.company}</p>
                  <p className="text-white/55 text-xs leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-[10px] px-2 py-0.5 bg-white/10 border border-white/20 text-white/80 rounded-full font-bold">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* External links */}
        <div className={`flex flex-wrap gap-3 transition-all duration-700 delay-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {externalLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full border-2 border-white/30 text-white text-sm font-bold hover:bg-[#CCFF00] hover:text-black hover:border-[#CCFF00] transition-all duration-200"
            >
              {label}
              <ExternalLink size={12} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
