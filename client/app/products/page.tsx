"use client";

import { motion, AnimatePresence } from "framer-motion";
import { 
  Rocket, Zap, Shield, BarChart3, Layers, Code, Cpu, 
  ArrowRight, CheckCircle2, ShoppingCart, Package, 
  Target, Calculator, BookOpen, UserPlus, FileText, Phone, Mail
} from "lucide-react";
import { useState, useRef } from "react";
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

const products = [
  {
    id: "billing",
    title: "Roanix Billing",
    subtitle: "High-Speed Industrial Billing",
    description: "The fastest billing engine for modern commerce. Engineered for high-volume transactions, automated tax compliance, and zero-latency performance.",
    icon: <Calculator className="w-12 h-12" />,
    features: [
      "GST & Multi-Tax Ready",
      "Instant Invoice Generation",
      "Barcode & Cloud-Print Support",
      "Real-time Revenue Analytics"
    ],
    color: "from-blue-500/20 to-cyan-500/20",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "erp",
    title: "Roanix Enterprise ERP",
    subtitle: "All-in-One Industrial OS",
    description: "A unified ecosystem to manage your entire business. From lead capture to balance sheet, every module talks to each other in real-time.",
    icon: <Layers className="w-12 h-12" />,
    features: [
      "Dynamic Sales Pipeline",
      "Smart Inventory Engine",
      "Double-Entry Accounting",
      "CRM & Lead Management"
    ],
    color: "from-purple-500/20 to-pink-500/20",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
  }
];

const erpModules = [
  { icon: <UserPlus className="w-6 h-6" />, name: "Lead Management", desc: "Convert prospects into partners with AI-driven tracking." },
  { icon: <ShoppingCart className="w-6 h-6" />, name: "Sales Engine", desc: "Automate quotes, orders, and contracts seamlessly." },
  { icon: <Package className="w-6 h-6" />, name: "Inventory Ops", desc: "Real-time stock tracking across multiple warehouses." },
  { icon: <BookOpen className="w-6 h-6" />, name: "Accounting Hub", desc: "Professional ledger, P&L, and balance sheet automation." }
];

export default function Products() {
  const [activeTab, setActiveTab] = useState("billing");
  const [showOptions, setShowOptions] = useState(false);

  return (
    <div className="flex flex-col w-full h-full relative">
      {/* ... (previous sections) */}
      
      {/* (I'll use a more surgical replace for the CTA below) */}
      {/* Hero Section */}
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
                Proprietary Engineering • 2026 Edition
            </motion.div>
          <AnimatedText 
            text="Software that" 
            className="text-5xl md:text-9xl font-black mb-2 tracking-tighter justify-center"
          />
          <AnimatedText 
            text="drives scale." 
            className="text-5xl md:text-9xl font-black text-primary tracking-tighter mb-12 justify-center"
          />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="text-xl md:text-2xl text-foreground/60 max-w-4xl mx-auto leading-relaxed font-medium"
          >
            Roanix&apos;s product suite is engineered to replace legacy bloat with high-performance digital ecosystems. Billing, Enterprise ERP, and everything in between.
          </motion.p>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="py-40 px-4 md:px-8 bg-foreground/1">
        <div className="max-w-7xl mx-auto">
          {/* Navigation Tabs */}
          <div className="flex justify-center mb-24">
            <div className="inline-flex p-2 bg-card border border-border rounded-[2rem] shadow-xl">
              {products.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setActiveTab(p.id)}
                  className={`px-12 py-4 rounded-xl font-black text-lg transition-all ${
                    activeTab === p.id 
                    ? "bg-primary text-white shadow-lg" 
                    : "text-foreground/40 hover:text-foreground"
                  }`}
                >
                  {p.title}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {products.map((product) => product.id === activeTab && (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center"
              >
                <div>
                  <div className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${product.color} flex items-center justify-center mb-10 text-primary shadow-inner`}>
                    {product.icon}
                  </div>
                  <h2 className="text-4xl md:text-7xl font-black tracking-tighter mb-6">{product.subtitle}</h2>
                  <p className="text-xl text-foreground/60 font-medium leading-relaxed mb-12 max-w-xl">
                    {product.description}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                    {product.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-3 font-bold text-foreground/80">
                        <CheckCircle2 className="w-5 h-5 text-primary" />
                        {feat}
                      </div>
                    ))}
                  </div>
                  <Magnetic strength={0.2}>
                    <button className="bg-primary text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-primary/90 transition-all flex items-center gap-3 group">
                      Request Demo
                      <ArrowRight className="w-6 h-6 group-hover:translate-x-1.5 transition-transform" />
                    </button>
                  </Magnetic>
                </div>
                <div className="relative">
                  <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="aspect-square rounded-[4rem] overflow-hidden border-8 border-card shadow-2xl relative z-10"
                  >
                    <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
                  </motion.div>
                  <div className={`absolute -inset-10 bg-gradient-to-br ${product.color} blur-[100px] opacity-30 -z-0`} />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* ERP Deep-Dive (If ERP Selected) */}
      <AnimatePresence>
        {activeTab === "erp" && (
          <motion.section 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="py-40 px-4 md:px-8 border-t border-border"
          >
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-24">
                <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6">The ERP Ecosystem.</h2>
                <p className="text-xl text-foreground/60 font-medium italic">Four core modules. One source of truth.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {erpModules.map((module, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-10 bg-card border border-border rounded-[2.5rem] hover:border-primary/50 transition-all group"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-colors">
                      {module.icon}
                    </div>
                    <h3 className="text-2xl font-black mb-4 tracking-tight">{module.name}</h3>
                    <p className="text-foreground/60 font-medium leading-relaxed">{module.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Final CTA */}
      <section className="py-40 px-4 md:px-8 relative overflow-hidden bg-primary">
          <div className="absolute inset-0 bg-grid-white/[0.05] bg-size-[4rem_4rem] pointer-events-none" />
          <div className="max-w-6xl mx-auto text-center relative z-10 text-white">
            <h2 className="text-4xl md:text-8xl font-black mb-8 tracking-tighter">Scale with Roanix.</h2>
            <p className="text-xl md:text-2xl text-white/70 mb-16 max-w-3xl mx-auto font-medium">
              We don&apos;t just sell software. We engineer unfair advantages for our partners. Limited onboarding slots for Q3 2026.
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
                      Book Product Demo
                      <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                    </button>
                  </Magnetic>
                  <Magnetic strength={0.2}>
                    <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-14 py-6 rounded-3xl font-black text-xl hover:bg-white/20 transition-all flex items-center gap-4 mx-auto sm:mx-0">
                      Product Roadmap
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
                  <h2 className="text-4xl md:text-6xl font-black mb-12 tracking-tighter text-white">Connect with us.</h2>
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
