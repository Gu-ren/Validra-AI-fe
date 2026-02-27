"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Target, AlertCircle, TrendingUp, ArrowRight, Layers, Sparkles, Cpu, Globe, Rocket, ShieldCheck, MousePointerClick, ChevronRight, BarChart2, PieChart, Activity } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { useNavigate } from "react-router-dom";




const CHART_DATA = [{
  name: 'Phase 1',
  score: 45,
  confidence: 60
}, {
  name: 'Phase 2',
  score: 52,
  confidence: 65
}, {
  name: 'Phase 3',
  score: 48,
  confidence: 62
}, {
  name: 'Phase 4',
  score: 61,
  confidence: 70
}, {
  name: 'Phase 5',
  score: 78,
  confidence: 85
}, {
  name: 'Phase 6',
  score: 85,
  confidence: 92
}, {
  name: 'Phase 7',
  score: 94,
  confidence: 98
}] as any[];
const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
};

const Navbar = () => <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-3rem)] max-w-xl">
    <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-full px-8 h-16 flex items-center justify-between shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
      <div className="flex items-center gap-3 group cursor-pointer">
        <div className="relative">
          <div className="absolute inset-0 bg-blue-500 blur-lg opacity-20 group-hover:opacity-40 transition-opacity" />
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center ">
              <Layers className="text-white" size={20} />
            </div>
        </div>
        <span className="text-md font-medium tracking-tight text-white">
          Validra <span className="text-zinc-500 font-light">AI</span>
        </span>
      </div>
      


      <div className="flex items-center gap-6">
        
      <button
  onClick={() => document.getElementById("cta")?.scrollIntoView({ behavior: "smooth" })}
  className="bg-white text-black px-5 py-2 rounded-full text-[12px] font-bold hover:bg-zinc-200 transition-all active:scale-95"
>
  Get Started
</button>

      </div>
    </div>
  </nav>;


const DashboardMockup = () => <div className="relative w-full max-w-3xl mx-auto">
    {/* Decorative Glows */}
    <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-pulse" />
    <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] animate-pulse delay-700" />
    
    <div className="relative bg-[#0A0A0A] border border-white/10 rounded-2xl shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)] overflow-hidden">
      {/* OS Header */}
      <div className="border-b border-white/5 bg-[#0D0D0D] px-6 py-4 flex items-center justify-between">
        <div className="flex gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-white/5" />
          <div className="w-2.5 h-2.5 rounded-full bg-white/5" />
          <div className="w-2.5 h-2.5 rounded-full bg-white/5" />
        </div>
        <div className="flex items-center gap-2 text-[9px] font-medium text-zinc-500 uppercase tracking-[0.2em]">
          <Activity size={10} className="text-blue-500/50" />
          <span>Neural Engine Active</span>
        </div>
        <div className="w-12" />
      </div>

      <div className="p-8 grid grid-cols-12 gap-10">
        {/* Sidebar Stats */}
        <div className="col-span-12 lg:col-span-4 space-y-8">
          <div className="space-y-1">
            <span className="text-[9px] font-semibold text-zinc-500 uppercase tracking-[0.2em]">Break-Even ROAS</span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-medium text-white tracking-tight">1.42</span>
              <span className="text-[10px] font-medium text-blue-400/80">Target</span>
            </div>
          </div>

          <div className="h-px bg-white/5 w-full" />

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-[9px] font-medium text-zinc-600 uppercase tracking-wider">Net Margin</span>
              <span className="text-[9px] font-semibold text-emerald-500/80 px-2 py-0.5 border border-emerald-500/20 rounded">32%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[9px] font-medium text-zinc-600 uppercase tracking-wider">CPC Threshold</span>
              <span className="text-[9px] font-semibold text-blue-500/80 px-2 py-0.5 border border-blue-500/20 rounded">$0.45</span>
            </div>
          </div>

          <div className="pt-4 space-y-3">
            <span className="text-[9px] font-semibold text-zinc-600 uppercase tracking-widest block mb-4">Strategic Angles</span>
            {['The Efficiency Loop', 'Zero-Burn Protocol', 'The Quick-Fix Hook'].map((hook, i) => <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/5">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500/40" />
                <span className="text-[11px] font-medium text-zinc-400"><span>{hook}</span></span>
              </div>)}
          </div>
        </div>

        {/* Main Chart Area */}
        <div className="col-span-12 lg:col-span-8">
          <div className="h-full min-h-[280px] flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <span className="text-[11px] font-medium text-zinc-400">Profitability Simulation</span>
              <div className="flex gap-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  <span className="text-[9px] text-zinc-500 font-medium uppercase tracking-wider">Simulated</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
                  <span className="text-[9px] text-zinc-500 font-medium uppercase tracking-wider">Confidence</span>
                </div>
              </div>
            </div>
            
            <div className="flex-1 w-full bg-white/[0.01] rounded-2xl border border-white/5 p-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={CHART_DATA}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff05" />
                  <XAxis dataKey="name" stroke="#52525b" fontSize={10} axisLine={false} tickLine={false} tick={{
                  fill: '#71717a'
                }} />
                  <Tooltip contentStyle={{
                  backgroundColor: '#0A0A0A',
                  border: '1px solid #ffffff10',
                  borderRadius: '12px'
                }} itemStyle={{
                  color: '#3b82f6',
                  fontSize: '12px'
                }} />
                  <Area type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
                  <Area type="monotone" dataKey="confidence" stroke="#ffffff20" strokeWidth={1} fill="transparent" strokeDasharray="5 5" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>;
const FEATURES = [{
  icon: <AlertCircle className="text-red-400" />,
  title: "Creative Guesswork",
  desc: "Stop launching ads based on 'gut feelings' and start using data-driven hooks that convert."
}, {
  icon: <Target className="text-orange-400" />,
  title: "Unknown Break-even ROAS",
  desc: "Never wonder if you're actually profitable again. Know your numbers before the first click."
}, {
  icon: <TrendingUp className="text-blue-400" />,
  title: "Wasted Ad Spend",
  desc: "Eliminate the 'testing' phase that burns thousands. Validate your strategy in our simulator."
}] as any[];
const STEPS = [{
  num: "01",
  label: "Step One",
  title: "Enter Product Details",
  desc: "Input your offer URL, COGS, and payout. Our engine analyzes the unit economics immediately.",
  icon: <Layers size={24} />
}, {
  num: "02",
  label: "Step Two",
  title: "Generate Strategic Angles",
  desc: "Receive 15+ high-intent ad angles based on proven direct response psychological triggers.",
  icon: <Sparkles size={24} />
}, {
  num: "03",
  label: "Step Three",
  title: "Simulate Profitability",
  desc: "Run the simulation to see predicted margins. Launch only the campaigns that math out.",
  icon: <Rocket size={24} />
}] as any[];


export const ValidraLanding = () => {
  const [activeTab, setActiveTab] = useState(0);
  const navigate = useNavigate();
  return <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-blue-500/30 relative">
      {/* Background Grids and Overlays */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Subtle Line Grid - Made smaller as requested */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
        backgroundSize: '40px 40px'
      }} />

        {/* Dynamic Gradients */}
        <div className="absolute top-[-10%] left-[-10%] w-[70%] h-[70%] bg-blue-600/10 blur-[180px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-indigo-900/10 blur-[160px] rounded-full animate-pulse [animation-delay:2s]" />
        <div className="absolute top-[30%] right-[10%] w-[40%] h-[40%] bg-purple-600/5 blur-[140px] rounded-full animate-pulse [animation-delay:4s]" />
        
        {/* Vignette */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#050505]/50 to-[#050505]" />
      </div>

      <div className="relative z-10">
        <Navbar />

        {/* Hero Section */}
        <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-36 overflow-hidden">
          {/* Background Elements */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none -z-10">
            <div className="absolute top-[-10%] left-[-20%] w-[60%] h-[60%] bg-blue-600/[0.03] blur-[150px] rounded-full" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/[0.02] blur-[120px] rounded-full" />
          </div>

          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col items-center text-center mb-24">
              <motion.div initial={{
              opacity: 0,
              y: 10
            }} animate={{
              opacity: 1,
              y: 0
            }} className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.03] border border-white/10 mb-10 backdrop-blur-sm">
                <div className="relative flex h-1.5 w-1.5">
                  <div className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-40" />
                  <div className="relative inline-flex rounded-full h-1.5 w-1.5 bg-blue-500/60" />
                </div>
                <span className="text-[9px] font-semibold text-zinc-500 uppercase tracking-[0.25em]">Engine v4.2 Live</span>
              </motion.div>

              <motion.h1 initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              delay: 0.1
            }} className="text-5xl lg:text-7xl font-medium tracking-tight leading-[1.1] mb-8 max-w-4xl text-white">
                Stop Guessing Your Ads. <br />
                <span className="text-zinc-500">
                  Validate Before You Launch.
                </span>
              </motion.h1>

              <motion.p initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              delay: 0.2
            }} className="text-lg text-zinc-500 mb-12 max-w-2xl font-normal leading-relaxed">
                Generate strategic ad angles and calculate your break-even ROAS in minutes. Built for affiliate marketers and media buyers who care about profit.
              </motion.p>

              <motion.div initial={{
              opacity: 0,
              scale: 0.98
            }} animate={{
              opacity: 1,
              scale: 1
            }} transition={{
              delay: 0.3
            }} className="flex flex-col sm:flex-row gap-4">
               <button
  onClick={() => scrollToSection("cta")}
  className="px-8 py-4 bg-white text-black rounded-full font-semibold text-sm hover:bg-zinc-200 transition-all flex items-center justify-center gap-2.5 group"
>
  <span>Validate a Campaign</span>
  <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
</button>

<button
  onClick={() => scrollToSection("how-it-works")}
  className="px-8 py-4 bg-white/[0.02] text-zinc-300 border border-white/10 rounded-full font-semibold text-sm hover:bg-white/[0.05] transition-all backdrop-blur-md"
>
  See How It Works
</button>

              </motion.div>
            </div>

            <motion.div initial={{
            opacity: 0,
            y: 40
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.5,
            duration: 1
          }}>
              <DashboardMockup />
            </motion.div>
          </div>
        </section>

        {/* Trust Bar - Enhanced Visibility */}
        <section className="py-12 border-y border-white/5 bg-white/[0.02] backdrop-blur-sm relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/5 to-transparent opacity-30" />
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="flex flex-wrap justify-center md:justify-between items-center gap-10 md:gap-12">
               {['Meta Business', 'Google Ads', 'TikTok For Business', 'Shopify Plus', 'ClickBank'].map(name => <div key={name} className="group flex items-center gap-2">
                   <div className="w-1.5 h-1.5 rounded-full bg-blue-500/20 group-hover:bg-blue-500 transition-colors" />
                   <span className="text-sm font-bold tracking-widest text-zinc-500 hover:text-zinc-200 transition-all duration-300 italic">
                     <span>{name}</span>
                   </span>
                 </div>)}
            </div>
          </div>
        </section>

        {/* Problems / Features - Better Visibility & Layout */}
        <section id="features" className="py-24 lg:py-32 relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
              <div className="order-2 lg:order-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
                  <span className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.2em]">The Problems We Solve</span>
                </div>
                <h2 className="text-4xl lg:text-5xl font-medium tracking-tight mb-8 leading-[1.15] text-white">
                  Stop Burning Budget <br />
                  <span className="text-zinc-500 font-light italic">on Blind Testing.</span>
                </h2>
                <p className="text-zinc-400 mb-12 text-lg font-light leading-relaxed max-w-xl">
                  Affiliate marketing is a game of margins. Most buyers lose money because they don't know their numbers or angles before hitting "publish."
                </p>
                
                <div className="grid gap-4">
                  {FEATURES.map((feature, i) => <div key={i} className="flex gap-6 p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 hover:bg-white/[0.03] transition-all duration-500 group">
                      <div className="shrink-0 w-12 h-12 bg-zinc-900 border border-white/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                        {React.cloneElement(feature.icon as React.ReactElement<any>, {
                      size: 20
                    })}
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-semibold text-lg text-zinc-100"><span>{feature.title}</span></h4>
                        <p className="text-sm text-zinc-500 leading-relaxed"><span>{feature.desc}</span></p>
                      </div>
                    </div>)}
                </div>
              </div>

              <div className="order-1 lg:order-2 relative">
                <div className="absolute inset-0 bg-blue-600/10 blur-[120px] rounded-full animate-pulse" />
                <div className="relative aspect-square max-w-md mx-auto flex items-center justify-center">
                  {/* Visual Representation of "Neural Core" */}
                  <div className="absolute inset-0 border border-white/[0.05] rounded-full animate-[spin_40s_linear_infinite]" />
                  <div className="absolute inset-8 border border-white/[0.03] rounded-full animate-[spin_25s_linear_infinite_reverse]" />
                  <div className="absolute inset-20 border border-blue-500/10 rounded-full" />
                  
                  <div className="relative z-10 w-48 h-48 bg-zinc-900/90 backdrop-blur-xl border border-white/10 rounded-3xl flex items-center justify-center shadow-[0_0_50px_-12px_rgba(59,130,246,0.3)]">
                    <div className="relative">
                      <Cpu size={56} className="text-blue-400" />
                      <div className="absolute inset-0 blur-xl bg-blue-500/40 -z-10" />
                    </div>
                  </div>

                  {[{
                  label: "CTR: 4.2%",
                  pos: "top-8 right-8",
                  color: "border-emerald-500/20 text-emerald-400"
                }, {
                  label: "ROAS: 5.1x",
                  pos: "bottom-16 left-4",
                  color: "border-blue-500/20 text-blue-400"
                }, {
                  label: "CPA: $4.12",
                  pos: "top-20 left-12",
                  color: "border-white/10 text-zinc-400"
                }].map((tag, i) => <motion.div key={i} initial={{
                  opacity: 0,
                  scale: 0.8
                }} whileInView={{
                  opacity: 1,
                  scale: 1
                }} transition={{
                  delay: i * 0.2
                }} className={`absolute ${tag.pos} bg-zinc-900/90 backdrop-blur-md border ${tag.color} px-5 py-2.5 rounded-full text-[10px] font-bold tracking-widest shadow-2xl z-20`}>
                      {tag.label}
                    </motion.div>)}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The System - Improved Spacing & Hierarchy */}
        <section id="how-it-works" className="py-24 lg:py-32 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-white/10" />
          
          <div className="max-w-7xl mx-auto px-6 text-center mb-24">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.4em] mb-4 block">Engineered Workflow</span>
            <h2 className="text-4xl lg:text-6xl font-medium tracking-tight text-white mb-6">3 Steps to Profitable Launches.</h2>
            <p className="text-zinc-500 max-w-xl mx-auto text-lg">Systematic validation that turns media buying from gambling into science.</p>
          </div>

          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-1/2 left-24 right-24 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent -translate-y-24" />
            
            {STEPS.map((step, i) => <div key={i} className="relative group">
                <div className="relative p-8 rounded-[2rem] bg-[#0A0A0A] border border-white/10 hover:border-blue-500/30 transition-all duration-500 flex flex-col h-full shadow-2xl">
                  <div className="mb-8 relative inline-block">
                    <div className="w-14 h-14 bg-zinc-900 border border-white/10 rounded-2xl flex items-center justify-center text-zinc-400 group-hover:border-blue-500/50 group-hover:text-blue-400 group-hover:shadow-[0_0_30px_-10px_rgba(59,130,246,0.3)] transition-all duration-700">
                      {React.cloneElement(step.icon as React.ReactElement<any>, {
                    size: 24
                  })}
                    </div>
                    <div className="absolute -top-4 -right-4 text-6xl font-black text-white/[0.03] select-none italic group-hover:text-blue-500/5 transition-colors duration-700">
                      {step.num}
                    </div>
                  </div>
                  
                  <div className="space-y-4 flex-1">
                    <div className="inline-flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-blue-500" />
                      <span className="text-[10px] font-bold text-blue-500/80 uppercase tracking-widest">{step.label}</span>
                    </div>
                    <h4 className="text-xl font-medium tracking-tight text-white group-hover:text-blue-50/90 transition-colors"><span>{step.title}</span></h4>
                    <p className="text-zinc-500 text-sm leading-relaxed"><span>{step.desc}</span></p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/[0.03] flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest">Automation Ready</span>
                    <ArrowRight size={14} className="text-zinc-600" />
                  </div>
                </div>
              </div>)}
          </div>
        </section>

        {/* Intelligence Showcase */}
        <section id="intelligence" className="py-32 lg:py-40 px-6">
          <div className="max-w-6xl mx-auto bg-zinc-900/30 rounded-[3.5rem] border border-white/[0.05] overflow-hidden shadow-2xl relative">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-500/[0.02] blur-3xl pointer-events-none" />
            
            <div className="grid lg:grid-cols-2">
              <div className="p-12 lg:p-20 relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-8">
                  <span className="text-[9px] font-bold text-blue-400 uppercase tracking-[0.2em]">Neural Simulation</span>
                </div>
                <h3 className="text-4xl lg:text-5xl font-medium tracking-tight mb-12 leading-tight text-white">
                  Simulate Your <br /> 
                  <span className="text-zinc-500 font-light italic">Success Path.</span>
                </h3>
                <div className="space-y-4">
                  {['Audience Sentiment', 'Market Saturation', 'Creative Fatigue'].map((tab, i) => <button key={tab} onClick={() => setActiveTab(i)} className={`w-full text-left p-6 rounded-2xl border transition-all duration-500 group relative overflow-hidden ${activeTab === i ? 'bg-white/[0.04] border-white/10 shadow-xl' : 'bg-transparent border-transparent opacity-40 hover:opacity-80'}`}>
                      {activeTab === i && <motion.div layoutId="activeTabGlow" className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-transparent pointer-events-none" />}
                      <div className="flex justify-between items-center relative z-10">
                        <div className="flex items-center gap-4">
                          <div className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${activeTab === i ? 'bg-blue-400 scale-125 shadow-[0_0_8px_rgba(96,165,250,0.8)]' : 'bg-zinc-600'}`} />
                          <span className={`font-medium text-sm tracking-wide ${activeTab === i ? 'text-white' : 'text-zinc-400'}`}><span>{tab}</span></span>
                        </div>
                        <ChevronRight size={16} className={`${activeTab === i ? 'rotate-90 text-blue-400' : 'text-zinc-600'} transition-all duration-500`} />
                      </div>
                    </button>)}
                </div>
              </div>

              <div className="relative bg-[#080808] border-l border-white/[0.05] p-12 lg:p-20 flex items-center justify-center min-h-[500px]">
                {/* Background Decoration for visualization area */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
                backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                backgroundSize: '24px 24px'
              }} />

                 <AnimatePresence mode="wait">
                   <motion.div key={activeTab} initial={{
                  opacity: 0,
                  scale: 0.95,
                  y: 10
                }} animate={{
                  opacity: 1,
                  scale: 1,
                  y: 0
                }} exit={{
                  opacity: 0,
                  scale: 1.05,
                  y: -10
                }} transition={{
                  duration: 0.4,
                  ease: "easeOut"
                }} className="w-full relative z-10">
                       {activeTab === 0 && <div className="space-y-10 max-w-sm mx-auto">
                           <div className="relative">
                             <div className="absolute inset-0 blur-3xl bg-blue-500/10 rounded-full" />
                             <PieChart className="w-40 h-40 mx-auto text-blue-500 relative z-10 drop-shadow-[0_0_15px_rgba(59,130,246,0.3)]" />
                           </div>
                           <div className="grid grid-cols-2 gap-6">
                             <div className="p-6 bg-white/[0.02] border border-white/5 rounded-2xl hover:bg-white/[0.04] transition-colors group">
                                <span className="text-[10px] text-zinc-500 uppercase font-bold block mb-2 tracking-widest">Optimism</span>
                                <span className="text-3xl font-black text-white group-hover:text-blue-400 transition-colors">92%</span>
                             </div>
                             <div className="p-6 bg-white/[0.02] border border-white/5 rounded-2xl hover:bg-white/[0.04] transition-colors group">
                                <span className="text-[10px] text-zinc-500 uppercase font-bold block mb-2 tracking-widest">Retention</span>
                                <span className="text-3xl font-black text-white group-hover:text-blue-400 transition-colors">4.8x</span>
                             </div>
                           </div>
                           <div className="p-6 bg-blue-500/[0.03] border border-blue-500/10 rounded-2xl">
                             <p className="text-zinc-400 text-sm leading-relaxed text-center font-medium italic">
                               "High purchase intent detected within 18-35 male demographic for this angle. Sentiment is overwhelmingly positive."
                             </p>
                           </div>
                         </div>}

                       {activeTab === 1 && <div className="space-y-10 max-w-sm mx-auto">
                            <div className="relative p-8 bg-zinc-900/50 rounded-3xl border border-white/5">
                              <BarChart2 className="w-32 h-32 mx-auto text-indigo-400 mb-8" />
                              <div className="space-y-4">
                                <div className="flex justify-between items-center px-1">
                                  <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Competition Density</span>
                                  <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Low</span>
                                </div>
                                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                                  <motion.div initial={{
                            width: 0
                          }} animate={{
                            width: "35%"
                          }} transition={{
                            duration: 1,
                            delay: 0.2
                          }} className="h-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
                                </div>
                              </div>
                            </div>
                            <div className="space-y-4">
                              <h5 className="text-white font-semibold text-center">Market Opportunity</h5>
                              <p className="text-sm text-zinc-500 text-center leading-relaxed">
                                Only 12 major competitors using this hook. High blue-ocean potential for immediate scaling without significant CPC pressure.
                              </p>
                            </div>
                          </div>}

                       {activeTab === 2 && <div className="space-y-10 max-w-sm mx-auto">
                            <div className="w-40 h-40 mx-auto relative flex items-center justify-center">
                              <div className="absolute inset-0 animate-pulse bg-purple-500/5 rounded-full blur-2xl" />
                              <Activity className="w-24 h-24 text-purple-500 relative z-10" />
                              <svg className="absolute inset-0 w-full h-full -rotate-90">
                                <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="2" fill="transparent" className="text-white/5" />
                                <motion.circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="2" fill="transparent" strokeDasharray="440" initial={{
                          strokeDashoffset: 440
                        }} animate={{
                          strokeDashoffset: 110
                        }} className="text-purple-500" />
                              </svg>
                            </div>
                            <div className="p-8 bg-purple-500/[0.04] border border-purple-500/10 rounded-[2rem] shadow-xl text-center">
                              <span className="text-[10px] font-black text-purple-400 block mb-3 uppercase tracking-[0.3em]">Durability Projection</span>
                              <p className="text-2xl font-bold text-white mb-2">45+ Days</p>
                              <p className="text-sm text-zinc-500">Stable performance expected before creative fatigue thresholds are triggered.</p>
                            </div>
                          </div>}
                   </motion.div>
                 </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="cta" className="py-40 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="relative p-px bg-white/10 rounded-[2.5rem] overflow-hidden">
              <div className="relative bg-[#050505] rounded-[2.45rem] py-20 px-12 lg:py-28 overflow-hidden">
                 <h2 className="text-4xl lg:text-5xl font-medium tracking-tight mb-8 relative z-10 text-white">
                   Ready to Scale <br /> 
                   <span className="text-zinc-500">With Confidence?</span>
                 </h2>
                 <p className="text-lg text-zinc-500 mb-12 max-w-xl mx-auto relative z-10 font-normal">
                   Join elite media buyers using Validra to calculate profitability and generate winning angles before spending a cent.
                 </p>
                 <div className="relative z-10 flex flex-col sm:flex-row gap-4 justify-center">
                 <button
  onClick={() => navigate("/validate-campaign")}
  className="px-10 py-5 bg-white text-black rounded-full font-semibold text-sm hover:bg-zinc-200 transition-all flex items-center justify-center gap-2.5"
>
  <span>Start Validating Campaign</span>
</button>

                 </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-24 px-6 border-t border-white/[0.03]">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-20">
              <div className="col-span-2">
                <div className="flex items-center gap-2 mb-8">
                  <div className="w-7 h-7 bg-zinc-800 border border-white/10 rounded flex items-center justify-center text-white">
                    <Zap size={14} className="text-blue-400" />
                  </div>
                  <span className="text-base font-medium tracking-tight text-white">Validra <span className="text-zinc-600 font-light">AI</span></span>
                </div>
                <p className="text-zinc-600 max-w-xs leading-relaxed text-[13px] font-normal">
                  Predictive intelligence for the modern advertiser. Built for the data-driven 1%.
                </p>
              </div>
              {[{
              h: "Ecosystem",
              l: ["Validator", "Angle Gen", "Simulator", "Risk Check"]
            }, {
              h: "Company",
              l: ["About", "Careers", "Philosophy", "Press"]
            }, {
              h: "Support",
              l: ["Guides", "API", "Status", "Contact"]
            }].map((col, i) => <div key={i}>
                  <h5 className="font-bold text-white mb-6 text-xs uppercase tracking-widest"><span>{col.h}</span></h5>
                  <ul className="space-y-4">
                    {col.l.map((link, j) => <li key={j}>
                        <a href="#" className="text-zinc-500 hover:text-white transition-colors text-sm font-medium"><span>{link}</span></a>
                      </li>)}
                  </ul>
                </div>)}
            </div>
            <div className="pt-10 border-t border-white/[0.03] flex flex-col md:flex-row justify-between items-center gap-6">
              <p className="text-[10px] text-zinc-700 font-semibold uppercase tracking-[0.2em]">© 2025 Validra AI.</p>
              <div className="flex gap-10">
                {['Twitter', 'LinkedIn', 'YouTube'].map(s => <a key={s} href="#" className="text-[10px] text-zinc-700 hover:text-white transition-colors font-semibold uppercase tracking-[0.2em]"><span>{s}</span></a>)}
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>;
};