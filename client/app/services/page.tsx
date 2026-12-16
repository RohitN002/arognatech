"use client";

import { motion, AnimatePresence } from "framer-motion";
import { 
  Code, Globe, Layers, Cpu, Zap, ArrowRight, CheckCircle2, 
  Terminal, Shield, BarChart3, Cloud, Layout, MousePointer2,
  Plus, Minus, HelpCircle, Briefcase, Handshake, Users, Rocket, Phone, Mail
} from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { AnimatedText } from "@/components/AnimatedText";
import { Magnetic } from "@/components/Magnetic";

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

const services = [
  {
    icon: <Briefcase className="w-8 h-8" />,
    title: "Industrial ERP",
    description: "Cloud-native ERP solutions designed for complexity. Real-time data, automated logistics, and total operational control.",
    features: ["Inventory Mastery", "Supply Chain Automation", "Financial Intelligence", "Zero-Latency Reporting"]
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Custom CRM Hubs",
    description: "Bespoke customer relationship tools that move at the speed of your business, not off-the-shelf limitations.",
    features: ["Predictive Sales Funnels", "AI-Powered Support", "Deep Analytics", "Omnichannel Mastery"]
  },
  {
    icon: <Code className="w-8 h-8" />,
    title: "Industrial Software",
    description: "Mission-critical custom applications for manufacturing, logistics, and heavy industry.",
    features: ["IoT Integration", "Real-Time Monitoring", "Legacy Modernization", "High-Security Architecture"]
  },
  {
    icon: <Rocket className="w-8 h-8" />,
    title: "MVP Launchpad",
    description: "Rapidly building the core experience for next-gen startups to dominate the market.",
    features: ["Prototype to Prod", "Feature Prioritization", "Market-Ready Code", "Scaling Strategy"]
  }
];

const methodologySteps = [
  {
    title: "Industrial Scale",
    description: "We build systems that aren't just fast, but resilient enough for mission-critical operations.",
    icon: <Shield className="w-6 h-6" />
  },
  {
    title: "Agile Sprints",
    description: "Rapid 1-week cycles ensuring we deliver value and visibility throughout the industrial build.",
    icon: <Layers className="w-6 h-6" />
  },
  {
    title: "Reliable Stack",
    description: "Battle-tested technologies (Next.js, PG, AWS) optimized for both speed and stability.",
    icon: <Terminal className="w-6 h-6" />
  },
  {
    title: "Data-First Logic",
    description: "Integrating deep automation and analytics into the core of every ERP and CRM ecosystem.",
    icon: <BarChart3 className="w-6 h-6" />
  }
];

const engagementModels = [
  {
    title: "Industrial Transformation",
    price: "Custom Project",
    description: "Full-scale ERP/CRM development designed to replace legacy systems with modern cloud tech.",
    features: ["End-to-End Migration", "Dedicated Team", "On-Prem / Cloud Hybrid", "Post-Launch Support"],
    icon: <Briefcase className="w-8 h-8" />
  },
  {
    title: "Zero-to-One MVP",
    price: "Fixed Price Sprint",
    description: "A dedicated 8-week sprint to take your startup idea from design to a fully-functional MVP.",
    features: ["Guaranteed Launch", "Visual UX/UI", "Clean Handover", "Pitch-Ready Product"],
    icon: <Rocket className="w-8 h-8" />
  },
  {
    title: "Innovation Retainer",
    price: "Monthly Squad",
    description: "A plug-and-play team of elite engineers acting as your continuous R&D and scaling engine.",
    features: ["Weekly Feature Drops", "Slack Availability", "CTO Strategy", "Continuous Optimization"],
    icon: <Zap className="w-8 h-8" />
  }
];

const faqs = [
  {
    question: "Do you build custom ERPs from scratch?",
    answer: "Yes. We avoid off-the-shelf limitations by building bespoke ERP ecosystems tailored exactly to your industrial workflow, ensuring maximum efficiency and data sovereignty."
  },
  {
    question: "Can you handle legacy system migrations?",
    answer: "Absolutely. We specialize in modernizing legacy industrial software, ensuring zero-latency transitions and deep data integrity throughout the process."
  },
  {
    question: "Is your software secure for sensitive industries?",
    answer: "Security is baked into our 'Industrial-Grade' methodology. We implement high-level encryption, multi-tenant isolation, and SOC2-compliant architectures by default."
  },
  {
    question: "What is your typical build time for a custom CRM?",
    answer: "A standard custom CRM hub typically takes 12-16 weeks for a full release, though we often launch core modules in as little as 6 weeks."
  }
];

function FAQItem({ question, answer }: { question: string, answer: string }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-border last:border-0 overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-8 flex items-center justify-between text-left hover:text-primary transition-colors"
      >
        <span className="text-xl md:text-2xl font-black tracking-tight">{question}</span>
        <div className={`p-2 rounded-full bg-foreground/5 transition-transform duration-500 ${isOpen ? 'rotate-180' : ''}`}>
          {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="pb-8 text-foreground/60 font-medium text-lg leading-relaxed max-w-4xl">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Services() {
  const [showOptions, setShowOptions] = useState(false);
  return (
    <div className="flex flex-col w-full h-full relative">
      {/* Header Section */}
      <section className="relative min-h-[70vh] flex items-center pt-32 pb-24 px-4 md:px-8 overflow-hidden">
        <div className="absolute inset-0 z-0 bg-grid-slate-200/[0.03] dark:bg-grid-white/[0.02] bg-size-[4rem_4rem]" />
        
        {/* Parallax Background Blob */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[120px] opacity-60 pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 w-full text-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-8 inline-block px-5 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 font-bold text-sm uppercase tracking-widest"
            >
                Industrial Grade • Startup Speed
            </motion.div>
          <AnimatedText 
            text="Infinite scale." 
            className="text-5xl md:text-9xl font-black mb-2 tracking-tighter justify-center"
          />
          <AnimatedText 
            text="Industrial power." 
            className="text-5xl md:text-9xl font-black text-primary tracking-tighter mb-12 justify-center"
          />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="text-xl md:text-2xl text-foreground/60 max-w-4xl mx-auto leading-relaxed font-medium"
          >
            From rapid MVPs for founders to mission-critical ERP and CRM solutions for global industries, we engineer the software that powers the modern economy.
          </motion.p>
        </div>
      </section>

      {/* Main Services Grid */}
      <section className="py-40 px-4 md:px-8 bg-foreground/1">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-10"
          >
            {services.map((service, idx) => (
              <motion.div 
                key={idx}
                variants={fadeIn}
                whileHover={{ y: -10 }}
                className="bg-card border border-border p-12 md:p-16 rounded-[3rem] shadow-sm hover:shadow-2xl transition-all duration-500 group"
              >
                <div className="w-20 h-20 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-10 group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                  {service.icon}
                </div>
                <h3 className="text-3xl md:text-4xl font-black mb-6 tracking-tight">{service.title}</h3>
                <p className="text-foreground/60 text-lg mb-10 font-medium leading-relaxed">{service.description}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-3 text-foreground/80 font-bold">
                        <CheckCircle2 className="w-5 h-5 text-primary" />
                        {feature}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Methodology Section */}
      <section className="py-40 px-4 md:px-8 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-7xl font-black tracking-tighter mb-6">Built for Reliability.</h2>
            <p className="text-xl text-foreground/60 font-medium">Combining high-velocity engineering with industrial-grade standards.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {methodologySteps.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center p-10 bg-card/40 border border-border rounded-[2.5rem]"
              >
                <div className="w-16 h-16 rounded-full bg-primary/5 text-primary flex items-center justify-center mx-auto mb-8">
                  {step.icon}
                </div>
                <h3 className="text-2xl font-black mb-4 tracking-tight">{step.title}</h3>
                <p className="text-foreground/60 font-medium leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Models Section */}
      <section className="py-40 px-4 md:px-8 bg-foreground/1">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-7xl font-black tracking-tighter mb-6">Engagement Plans.</h2>
            <p className="text-xl text-foreground/60 font-medium">Strategic partnership models tailored for both industrial scale and startup launch.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {engagementModels.map((model, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-card border-2 border-border p-12 rounded-[3.5rem] relative hover:border-primary/40 transition-colors group"
              >
                <div className="absolute top-0 right-12 translate-y-[-50%] w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center shadow-xl">
                  {model.icon}
                </div>
                <h3 className="text-3xl font-black mb-2 tracking-tight">{model.title}</h3>
                <p className="text-primary font-bold mb-6">{model.price}</p>
                <p className="text-foreground/60 font-medium mb-10 leading-relaxed">{model.description}</p>
                <ul className="space-y-4 mb-10">
                  {model.features.map((feat, fidx) => (
                    <li key={fidx} className="flex items-center gap-3 font-bold text-foreground/80">
                      <Zap className="w-4 h-4 text-primary" />
                      {feat}
                    </li>
                  ))}
                </ul>
                <Magnetic strength={0.2}>
                  <button className="w-full py-5 bg-foreground text-background dark:bg-foreground dark:text-background rounded-2xl font-black text-lg group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-xl">
                    Secure your squad
                  </button>
                </Magnetic>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-40 px-4 md:px-8 border-t border-border">
          <div className="max-w-5xl mx-auto">
             <div className="text-center mb-24">
                <HelpCircle className="w-16 h-16 text-primary mx-auto mb-8" />
                <h2 className="text-4xl md:text-7xl font-black tracking-tighter mb-6">Founders &amp; Industries.</h2>
                <p className="text-xl text-foreground/60 font-medium">Everything you need to know about working with the Roanix squad.</p>
             </div>
             <div className="space-y-4">
                {faqs.map((faq, idx) => (
                  <FAQItem key={idx} {...faq} />
                ))}
             </div>
          </div>
      </section>

      {/* Final CTA */}
      <section className="py-40 px-4 md:px-8 relative overflow-hidden bg-primary">
          <div className="absolute inset-0 bg-grid-white/[0.05] bg-size-[4rem_4rem] pointer-events-none" />
          <div className="max-w-6xl mx-auto text-center relative z-10 text-white">
            <h2 className="text-4xl md:text-8xl font-black mb-8 tracking-tighter">Start the Engine.</h2>
            <p className="text-xl md:text-2xl text-white/70 mb-16 max-w-3xl mx-auto font-medium">
              We take on a limited number of high-stakes projects per quarter in 2026. Reach out to see if your vision aligns with our squad.
            </p>
            <AnimatePresence mode="wait">
              {!showOptions ? (
                <motion.div
                  key="initial"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col sm:flex-row gap-8 justify-center"
                >
                  <Magnetic strength={0.2}>
                    <button 
                      onClick={() => setShowOptions(true)}
                      className="bg-white text-primary px-14 py-6 rounded-3xl font-black text-xl hover:bg-white/90 transition-all shadow-2xl flex items-center gap-4 group mx-auto sm:mx-0"
                    >
                      Secure your spot
                      <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                    </button>
                  </Magnetic>
                  <Magnetic strength={0.2}>
                    <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-14 py-6 rounded-3xl font-black text-xl hover:bg-white/20 transition-all flex items-center gap-4 mx-auto sm:mx-0">
                      Our Solution Playbook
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
                        className="flex-1 flex items-center justify-center gap-4 bg-white text-primary p-8 rounded-4xl font-black text-2xl hover:scale-105 transition-all shadow-xl"
                      >
                        <Phone className="w-8 h-8" />
                        Call Us
                      </Link>
                    </Magnetic>
                    <Magnetic strength={0.2}>
                      <Link 
                        href="mailto:hello@Roanix.tech"
                        className="flex-1 flex items-center justify-center gap-4 bg-white/10 backdrop-blur-md border border-white/30 text-white p-8 rounded-4xl font-black text-2xl hover:scale-105 transition-all shadow-xl"
                      >
                        <Mail className="w-8 h-8" />
                        Send Inquiry
                      </Link>
                    </Magnetic>
                  </div>
                  <button 
                    onClick={() => setShowOptions(false)}
                    className="mt-12 text-white/50 font-bold hover:text-white transition-colors uppercase tracking-widest text-sm"
                  >
                    Go Back
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
      </section>
    </div>
  );
}
