"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, Code, Cpu, Globe, Layers, Zap, Phone, Mail, Briefcase, Users } from "lucide-react";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import { AnimatedText } from "@/components/AnimatedText";
import { Magnetic } from "@/components/Magnetic";
import { useInView } from "framer-motion";

function Counter({ value }: { value: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);
  const target = parseInt(value.replace(/\D/g, '')); // Strip non-numeric chars like '+'

  useEffect(() => {
    if (isInView && !isNaN(target)) {
      let start = 0;
      const duration = 2000;
      const increment = target / (duration / 16); // ~60fps
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, target]);

  return <span ref={ref}>{isNaN(target) ? value : count + (value.includes("+") ? "+" : "")}</span>;
}

const services = [
  {
    icon: <Code className="w-8 h-8" />,
    title: "Custom Software",
    desc: "Bespoke industrial solutions built with precision and power."
  },
  {
    icon: <Layers className="w-8 h-8" />,
    title: "Enterprise ERP",
    desc: "Streamline your entire operation with a custom-engineered ERP."
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Startup MVPs",
    desc: "From zero to launch in record time with elite engineering."
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Industrial CRM",
    desc: "Advanced customer relationship tools tailored for your industry."
  }
];

export default function Home() {
  const [showOptions, setShowOptions] = useState(false);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -150]);

  return (
    <div ref={containerRef} className="flex flex-col w-full relative">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-32 pb-24 px-4 md:px-8 overflow-hidden">
        {/* Animated Background Grid */}
        <div className="absolute inset-0 z-0 bg-grid-slate-200/[0.03] dark:bg-grid-white/[0.02] bg-size-[4rem_4rem]" />
        
        {/* Parallax Background Blob */}
        <motion.div 
          style={{ y: y1 }}
          className="absolute top-0 right-0 -mr-20 -mt-20 w-[800px] h-[800px] rounded-full bg-primary/10 blur-[120px] opacity-60 pointer-events-none" 
        />

        <div className="max-w-7xl mx-auto relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-bold text-sm uppercase tracking-widest"
          >
            Founded in 2026 • The Future of Engineering
          </motion.div>
          <AnimatedText 
            text="Software for founders" 
            className="text-6xl md:text-9xl font-black mb-2 tracking-tighter"
          />
          <AnimatedText 
            text="& industries." 
            className="text-6xl md:text-9xl font-black text-primary tracking-tighter mb-12"
          />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="text-xl md:text-2xl text-foreground/60 max-w-3xl leading-relaxed font-medium"
          >
            We are a high-performance engineering squad building the future of digital-first industries. From rapid MVPs to complex ERP/CRM ecosystems, we scale your vision with industrial-grade precision.
          </motion.p>
          
          <div className="mt-16 flex flex-wrap gap-8 items-center">
            <Magnetic>
              <Link href="/services" className="bg-primary text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-primary/90 transition-all flex items-center gap-3 shadow-2xl shadow-primary/20 group">
                Start your project
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1.5 transition-transform" />
              </Link>
            </Magnetic>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 border-y border-border bg-foreground/1">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
                {[
                    { label: "High-Impact Launches", value: "12+" },
                    { label: "Avg. Time to Market", value: "6 Weeks" },
                    { label: "Capital Facilitated", value: "$15M+" },
                    { label: "Partner Satisfaction", value: "100%" }
                ].map((stat, idx) => (
                    <div key={idx} className="flex flex-col">
                        <span className="text-4xl md:text-6xl font-black text-primary mb-2 tracking-tighter">
                            <Counter value={stat.value} />
                        </span>
                        <span className="text-sm font-black uppercase tracking-[0.2em] text-foreground/40">{stat.label}</span>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* Clients Marquee Section */}
      <section className="py-20 border-y border-border overflow-hidden bg-foreground/1">
        <div className="max-w-7xl mx-auto px-4 md:px-8 mb-10 text-center">
            <p className="text-sm font-black uppercase tracking-[0.3em] text-foreground/40">Trusted by Disruptive Startups & Industries</p>
        </div>
        <div className="flex overflow-hidden relative">
            <motion.div 
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="flex gap-20 items-center whitespace-nowrap px-10"
            >
                {Array(2).fill(null).map((_, i) => (
                    <div key={i} className="flex gap-20 items-center">
                        <span className="text-4xl font-black text-foreground/10 flex items-center gap-4"><Zap className="w-10 h-10" /> VELOCITY</span>
                        <span className="text-4xl font-black text-foreground/10 flex items-center gap-4"><Layers className="w-10 h-10" /> STACKED</span>
                        <span className="text-4xl font-black text-foreground/10 flex items-center gap-4"><Cpu className="w-10 h-10" /> NEURA</span>
                        <span className="text-4xl font-black text-foreground/10 flex items-center gap-4"><Globe className="w-10 h-10" /> ATLAS</span>
                        <span className="text-4xl font-black text-foreground/10 flex items-center gap-4"><Code className="w-10 h-10" /> NEXUS</span>
                    </div>
                ))}
            </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-40 px-4 md:px-8 relative bg-foreground/1">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-7xl font-black tracking-tighter mb-8 italic">The Engineering Sprint.</h2>
              <p className="text-xl text-foreground/60 font-medium leading-relaxed">
                We don&apos;t just build features; we build businesses and systems. Our process is optimized for speed, reliability, and unstoppable momentum.
              </p>
            </div>
            <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-foreground/20">01</div>
                <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-foreground/20">02</div>
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white">03</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Ideate", desc: "Refining your vision into a lean, scalable product or system strategy." },
              { step: "02", title: "Prototype", desc: "Rapidly building the core experience to validate with real users or data." },
              { step: "03", title: "Launch", desc: "Deploying high-performance software that sets you apart from day one." },
              { step: "04", title: "Scale", desc: "Systematically expanding your platform as your user base or operation explodes." }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-10 bg-card border border-border rounded-[2.5rem] relative group hover:border-primary/50 transition-colors"
              >
                <div className="text-sm font-black text-primary mb-6">{item.step}</div>
                <h3 className="text-2xl font-black mb-4 tracking-tight">{item.title}</h3>
                <p className="text-foreground/60 font-medium leading-relaxed">{item.desc}</p>
                <div className="absolute bottom-6 right-8 opacity-0 group-hover:opacity-10 transition-opacity">
                    <ArrowRight className="w-12 h-12 -rotate-45" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-40 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-7xl font-black tracking-tighter mb-8">Core Engine.</h2>
              <p className="text-xl text-foreground/60 font-medium leading-relaxed">
                Everything you need to ship world-class software at startup speed and industrial scale. No bloat, just performance.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {services.map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.8 }}
                whileHover={{ y: -10 }}
                className="p-12 md:p-16 rounded-[3.5rem] bg-card border border-border hover:shadow-2xl transition-all group overflow-hidden relative"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] group-hover:bg-primary/10 transition-colors" />
                <div className="w-20 h-20 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-10 group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                  {service.icon}
                </div>
                <h3 className="text-3xl font-black mb-6 tracking-tight">{service.title}</h3>
                <p className="text-foreground/60 text-lg leading-relaxed font-medium">
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-40 px-4 md:px-8 border-t border-border bg-foreground/1">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-7xl font-black tracking-tighter mb-6">Built for Reliability.</h2>
            <p className="text-xl text-foreground/60 font-medium">Our battle-tested stack for scaling apps and industries.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { name: "Next.js", icon: <Layers className="w-8 h-8" /> },
              { name: "TypeScript", icon: <Code className="w-8 h-8" /> },
              { name: "Node.js", icon: <Cpu className="w-8 h-8" /> },
              { name: "AWS", icon: <Globe className="w-8 h-8" /> },
              { name: "Tailwind", icon: <Zap className="w-8 h-8" /> },
              { name: "PostgreSQL", icon: <Layers className="w-8 h-8" /> }
            ].map((tech, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="flex flex-col items-center gap-4 p-8 bg-card border border-border rounded-3xl group"
              >
                <div className="w-14 h-14 rounded-2xl bg-foreground/5 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                  {tech.icon}
                </div>
                <span className="font-black text-sm uppercase tracking-widest text-foreground/60">{tech.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Insights Section */}
      <section className="py-40 px-4 md:px-8 bg-foreground/1">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-7xl font-black tracking-tighter mb-8 italic">The Journal.</h2>
              <p className="text-xl text-foreground/60 font-medium leading-relaxed">
                Insights on building, scaling, and succeeding as a modern startup or industry leader.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { title: "Building an MVP in 6 Weeks", tag: "Strategy", img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=600" },
              { title: "Scaling ERP for 1M Transactions", tag: "Industrial", img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600" },
              { title: "The Art of User-Centric CRM", tag: "UX/UI", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600" }
            ].map((post, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-16/10 rounded-[2.5rem] overflow-hidden mb-8 shadow-xl">
                    <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-6 left-6 px-4 py-1.5 bg-white/20 backdrop-blur-md rounded-full text-xs font-black uppercase text-white tracking-widest border border-white/20">
                        {post.tag}
                    </div>
                </div>
                <h3 className="text-2xl font-black mb-4 tracking-tight group-hover:text-primary transition-colors">{post.title}</h3>
                <div className="flex items-center text-primary font-bold">
                    Read article <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 px-4 md:px-8 relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-6xl mx-auto rounded-[4rem] bg-card border-2 border-border p-16 md:p-32 text-center relative z-10 overflow-hidden shadow-2xl backdrop-blur-sm"
        >
          {/* Glowing gradient background */}
          <div className="absolute -top-32 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] pointer-events-none" />

          <AnimatePresence mode="wait">
            {!showOptions ? (
              <motion.div
                key="initial"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-5xl md:text-8xl font-black mb-10 tracking-tighter">Ready to scale?</h2>
                <p className="text-xl md:text-2xl text-foreground/60 mb-16 max-w-2xl mx-auto font-medium">
                  Let&apos;s build the future together. Reach out to start your project.
                </p>
                <div className="flex justify-center">
                  <Magnetic>
                    <button 
                      onClick={() => setShowOptions(true)}
                      className="bg-primary text-white px-12 py-6 rounded-2xl font-black text-xl hover:bg-primary/90 transition-all shadow-2xl shadow-primary/30 flex items-center gap-4 group"
                    >
                      Start Your Journey
                      <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
                    </button>
                  </Magnetic>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="options"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center"
              >
                <h2 className="text-4xl md:text-6xl font-black mb-12 tracking-tighter">Connect with us.</h2>
                <div className="flex flex-col sm:flex-row gap-8 w-full max-w-2xl">
                  <Magnetic strength={0.2}>
                    <Link 
                      href="tel:7010302030"
                      className="flex-1 flex items-center justify-center gap-4 bg-primary text-white p-8 rounded-4xl font-black text-2xl hover:scale-105 transition-all shadow-xl shadow-primary/20"
                    >
                      <Phone className="w-8 h-8" />
                      Call Us
                    </Link>
                  </Magnetic>
                  <Magnetic strength={0.2}>
                    <Link 
                      href="mailto:roanixtechnologies@gmail.com"
                      className="flex-1 flex items-center justify-center gap-4 bg-foreground text-background dark:bg-zinc-800 dark:text-white p-8 rounded-4xl font-black text-2xl hover:scale-105 transition-all shadow-xl"
                    >
                      <Mail className="w-8 h-8" />
                      Send Inquiry
                    </Link>
                  </Magnetic>
                </div>
                <button 
                  onClick={() => setShowOptions(false)}
                  className="mt-12 text-foreground/40 font-bold hover:text-primary transition-colors uppercase tracking-widest text-sm"
                >
                  Go Back
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </section>
    </div>
  );
}
