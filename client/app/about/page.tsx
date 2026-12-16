"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { 
  Rocket, Target, Zap, Heart, Globe, ArrowRight, Phone, Mail,
  Github, Twitter, Linkedin
} from "lucide-react";
import { useRef, useState } from "react";
import { AnimatedText } from "@/components/AnimatedText";
import { Magnetic } from "@/components/Magnetic";
import Link from "next/link";

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.8, 
      ease: [0.22, 1, 0.36, 1] as any 
    } 
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const storyTimeline = [
  {
    year: "Early 2026",
    title: "The Genesis",
    description: "Roanix was born from a singular vision: to bridge the gap between rapid startup innovation and mission-critical industrial reliability."
  },
  {
    year: "Q2 2026",
    title: "Industrial Bridge",
    description: "Expanded our core engine to include custom ERP and CRM ecosystems, providing high-performance alternatives to bloated legacy platforms."
  },
  {
    year: "Q3 2026",
    title: "AI Domination",
    description: "Pivoted to an AI-first development engine, allowing us to build complex industrial platforms with the speed and agility of a startup."
  },
  {
    year: "Now",
    title: "The Momentum",
    description: "The premier 2026 engineering squad, scaling the next generation of digital-first unicorns and industrial leaders."
  }
];

const values = [
  {
    icon: <Rocket className="w-8 h-8" />,
    title: "Launch Fast",
    description: "Speed is our primary feature. We ship meaningful products in weeks, not months."
  },
  {
    icon: <Target className="w-8 h-8" />,
    title: "Focus on Core",
    description: "We help you identify and build the 20% of features that drive 80% of value."
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Lean Engineering",
    description: "No technical debt, no bloat. Just clean, scalable code built for growth."
  },
  {
    icon: <Heart className="w-8 h-8" />,
    title: "Founder First",
    description: "We aren't just an agency; we are your technical co-founders for the next 6-12 months."
  }
];

const cultureImages = [
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"
];

export default function About() {
  const [showOptions, setShowOptions] = useState(false);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <div ref={containerRef} className="flex flex-col w-full h-full relative">
      {/* Header Section */}
      <section className="relative min-h-[70vh] flex items-center pt-32 pb-24 px-4 md:px-8 overflow-hidden">
        <div className="absolute inset-0 z-0 bg-grid-slate-200/[0.03] dark:bg-grid-white/[0.02] bg-size-[4rem_4rem]" />
        
        {/* Parallax Background Blob */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[120px] opacity-60 pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 w-full text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-8 inline-block px-5 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 font-bold text-sm uppercase tracking-widest"
          >
            Built by Founders, for Founders
          </motion.div>
          <AnimatedText 
            text="Industrial scale." 
            className="text-5xl md:text-8xl font-black mb-2 tracking-tighter justify-center md:justify-start"
          />
          <AnimatedText 
            text="Startup speed." 
            className="text-5xl md:text-8xl font-black text-primary tracking-tighter mb-12 justify-center md:justify-start"
          />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="text-xl md:text-2xl text-foreground/60 max-w-3xl leading-relaxed font-medium mx-auto md:mx-0"
          >
            Roanix Technologies is a high-performance software laboratory. We bridge the gap between rapid startup innovation and the rock-solid reliability required by industrial-scale ERP and CRM ecosystems.
          </motion.p>
        </div>
      </section>

      {/* Story Timeline Section */}
      <section className="py-40 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            <div>
              <h2 className="text-4xl md:text-7xl font-black tracking-tighter mb-12">Our Story.</h2>
              <div className="space-y-16">
                {storyTimeline.map((item, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="relative pl-12 border-l border-primary/20"
                  >
                    <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-primary shadow-[0_0_15px_rgba(var(--primary-rgb),0.5)]" />
                    <span className="text-sm font-black text-primary uppercase tracking-widest mb-4 block">{item.year}</span>
                    <h3 className="text-3xl font-black mb-4 tracking-tight">{item.title}</h3>
                    <p className="text-xl text-foreground/60 font-medium leading-relaxed">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="relative">
              <motion.div 
                style={{ y: y1 }}
                className="aspect-[3/4] rounded-[4rem] overflow-hidden shadow-2xl sticky top-40"
              >
                <img src={cultureImages[0]} alt="Culture" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Networking Section */}
      <section className="py-40 px-4 md:px-8 border-t border-border">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-10"
          >
            <Globe className="w-12 h-12" />
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-7xl font-black tracking-tighter mb-8"
          >
            A Global Talent Grid.
          </motion.h2>
          <p className="text-xl text-foreground/60 font-medium max-w-3xl mb-16 leading-relaxed">
            We don&apos;t have offices. We have the top 1% of engineers and designers from around the world, collaborating in a high-bandwidth, remote-first environment.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 w-full">
            {[
              { label: "Makers", value: "35+" },
              { label: "Timezones", value: "12" },
              { label: "Series A Support", value: "15+" },
              { label: "Response Time", value: "<1h" }
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col">
                <span className="text-4xl md:text-6xl font-black text-primary mb-2 tracking-tighter">{stat.value}</span>
                <span className="text-sm font-black uppercase tracking-widest text-foreground/40">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Final CTA */}
      <section className="py-40 px-4 md:px-8 relative overflow-hidden bg-foreground/1">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-5xl mx-auto rounded-[3.5rem] bg-foreground text-background dark:bg-card dark:text-foreground p-16 md:p-24 text-center relative z-10 overflow-hidden shadow-2xl"
          >
            <AnimatePresence mode="wait">
              {!showOptions ? (
                <motion.div
                  key="initial"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-4xl md:text-7xl font-black mb-8 tracking-tighter">Ready to ignite?</h2>
                  <p className="text-xl text-background/60 dark:text-foreground/60 mb-14 max-w-2xl mx-auto font-medium">
                    We only take on 3 new projects per quarter to ensure zero-to-one excellence. Claim your spot.
                  </p>
                  <Magnetic strength={0.2}>
                    <button 
                      onClick={() => setShowOptions(true)}
                      className="bg-primary text-white px-12 py-5 rounded-2xl font-black text-xl hover:bg-primary/90 transition-all duration-500 shadow-2xl flex items-center gap-3 mx-auto group"
                    >
                      Work with our squad
                      <ArrowRight className="w-6 h-6 group-hover:translate-x-1.5 transition-transform duration-300" />
                    </button>
                  </Magnetic>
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
                        href="mailto:hello@Roanix.tech"
                        className="flex-1 flex items-center justify-center gap-4 bg-background text-foreground dark:bg-zinc-800 dark:text-white p-8 rounded-4xl font-black text-2xl hover:scale-105 transition-all shadow-xl"
                      >
                        <Mail className="w-8 h-8" />
                        Send Inquiry
                      </Link>
                    </Magnetic>
                  </div>
                  <button 
                    onClick={() => setShowOptions(false)}
                    className="mt-12 text-background/40 dark:text-foreground/40 font-bold hover:text-primary transition-colors uppercase tracking-widest text-sm"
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
