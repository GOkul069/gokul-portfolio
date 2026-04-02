"use client";
import { useEffect, useRef, useState } from "react";
import { Mail, Linkedin, Github, BarChart2, BookOpen, Star, MapPin, Phone, ArrowRight } from "lucide-react";

const shadowStyle = "1px 1px 0 #001A99,2px 2px 0 #001A99,3px 3px 0 #001A99,4px 4px 0 #001A99,5px 5px 0 #001A99,6px 6px 0 #001A99";

const contactLinks = [
  { icon: Mail, label: "EMAIL", value: "gokuljobs50@gmail.com", href: "mailto:gokuljobs50@gmail.com" },
  { icon: Linkedin, label: "LINKEDIN", value: "gokulreddy06", href: "https://www.linkedin.com/in/gokulreddy06/" },
  { icon: Github, label: "GITHUB", value: "GOkul069", href: "https://github.com/GOkul069" },
  { icon: BarChart2, label: "TABLEAU", value: "View Dashboards", href: "https://public.tableau.com/app/profile/gokul.reddy.girish.kumar/vizzes" },
  { icon: BookOpen, label: "MEDIUM", value: "@mailtogokulreddy", href: "https://medium.com/@mailtogokulreddy" },
  { icon: Star, label: "RPUBS", value: "rpubs.com/gokul06", href: "https://rpubs.com/gokul06" },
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

export default function Contact() {
  const { ref, visible } = useInView();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
    const body = encodeURIComponent(`Hi Gokul,\n\n${form.message}\n\nBest,\n${form.name}\n${form.email}`);
    window.open(`mailto:gokuljobs50@gmail.com?subject=${subject}&body=${body}`);
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section
      id="contact"
      className="bg-[#0038FF] text-white py-16 md:py-24 relative rounded-t-[2.5rem] md:rounded-t-[3.5rem] -mt-8 shadow-[0_-20px_50px_rgba(0,0,0,0.15)] z-50 overflow-hidden selection:bg-[#CCFF00] selection:text-black"
    >
      {/* Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff15_1px,transparent_1px),linear-gradient(to_bottom,#ffffff15_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none rounded-t-[2.5rem] md:rounded-t-[3.5rem]" />

      <div ref={ref} className="relative max-w-6xl mx-auto px-6 md:px-10">

        {/* Label */}
        <p className="text-[#CCFF00] font-mono text-xs tracking-widest uppercase mb-4 font-bold">
          // 06. Contact
        </p>

        {/* Big header */}
        <h2
          className={`text-[clamp(3.5rem,10vw,110px)] font-black uppercase leading-none tracking-tighter mb-4 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ fontFamily: '"Arial Black", Impact, sans-serif', textShadow: shadowStyle }}
        >
          LET&apos;S<br className="hidden md:block" /> TALK
        </h2>

        <div className="flex flex-wrap gap-4 text-white/50 text-sm mb-12">
          <span className="flex items-center gap-1.5"><MapPin size={13} className="text-[#CCFF00]" />Cincinnati, OH · Open to relocate</span>
          <span className="flex items-center gap-1.5"><Phone size={13} className="text-[#CCFF00]" />(513) 212-0874</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">

          {/* Form */}
          <div className={`transition-all duration-700 delay-100 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-[2rem] p-8">
              {sent ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-[#CCFF00] rounded-full flex items-center justify-center mx-auto mb-4">
                    <ArrowRight size={28} className="text-black" />
                  </div>
                  <h4 className="font-black text-[#CCFF00] text-xl mb-2" style={{ fontFamily: '"Arial Black", Impact, sans-serif' }}>
                    MESSAGE SENT!
                  </h4>
                  <p className="text-white/60 text-sm">Your email client opened. Looking forward to connecting.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {(["name", "email"] as const).map((field) => (
                    <div key={field}>
                      <label className="block text-[#CCFF00] font-mono text-[10px] tracking-widest uppercase mb-2 font-bold">
                        {field}
                      </label>
                      <input
                        type={field === "email" ? "email" : "text"}
                        required
                        value={form[field]}
                        onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                        className="w-full bg-white/5 border-2 border-white/20 rounded-2xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-[#CCFF00] transition-colors duration-200"
                        placeholder={field === "name" ? "Your full name" : "your@email.com"}
                      />
                    </div>
                  ))}
                  <div>
                    <label className="block text-[#CCFF00] font-mono text-[10px] tracking-widest uppercase mb-2 font-bold">
                      Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full bg-white/5 border-2 border-white/20 rounded-2xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-[#CCFF00] transition-colors duration-200 resize-none"
                      placeholder="Tell me about the opportunity..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-4 bg-[#CCFF00] text-black font-black rounded-2xl hover:bg-white transition-colors duration-200 text-sm"
                    style={{ fontFamily: '"Arial Black", Impact, sans-serif' }}
                  >
                    SEND MESSAGE <ArrowRight size={16} />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Links grid */}
          <div className={`grid grid-cols-2 gap-3 transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
            {contactLinks.map(({ icon: Icon, label, value, href }, i) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className={`group bg-white/10 backdrop-blur-sm border border-white/20 rounded-[1.5rem] p-5 hover:bg-[#CCFF00] hover:border-[#CCFF00] transition-all duration-300 hover:-translate-y-1 ${
                  visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${i * 60 + 300}ms` }}
              >
                <div className="w-9 h-9 bg-white/10 group-hover:bg-black/10 rounded-xl flex items-center justify-center mb-3 transition-colors duration-300">
                  <Icon size={16} className="text-white group-hover:text-black transition-colors duration-300" />
                </div>
                <div className="text-white group-hover:text-black font-black text-xs transition-colors duration-300" style={{ fontFamily: '"Arial Black", Impact, sans-serif' }}>
                  {label}
                </div>
                <div className="text-white/50 group-hover:text-black/50 text-[10px] truncate mt-0.5 transition-colors duration-300">
                  {value}
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-white/25 text-xs font-mono">
          <span>© 2026 Gokul Reddy Girish Kumar</span>
          <span>Built with Next.js + Tailwind CSS</span>
          <span>Cincinnati, OH</span>
        </div>
      </div>
    </section>
  );
}
