'use client';

import { useNavigate } from 'react-router-dom';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight,
  Copy,
  TrendingUp,
  DollarSign,
  Target,
  Layers,
  ShieldCheck,
  Zap,
  BarChart3,
  MessageSquare,
  Layout,
  Users,
  Download,
  RefreshCcw,
  ArrowRight,
  Sparkles,
  Info,
  Settings2,
  Rocket,
} from 'lucide-react';
import { useLocation } from 'react-router-dom';

// --- Types ---
interface StrategicAngle {
  id: string;
  category: 'Fear' | 'Logical' | 'Aspirational' | 'Social Proof';
  title: string;
  whyItWorks: string;
  creativeDirection: string;
}
interface HeadlineData {
  id: string;
  text: string;
  hook: string;
  type: string;
}
interface UGCHook {
  id: string;
  script: string;
  visual: string;
  angle: string;
}
interface PsychologyPrinciple {
  id: string;
  principle: string;
  application: string;
  example: string;
}
interface ProjectionData {
  spend: string;
  conversions: number;
  revenue: string;
  profit: string;
}

const PROJECTIONS: ProjectionData[] = [
  {
    spend: '$1,000',
    conversions: 26,
    revenue: '$2,314',
    profit: '$1,104',
  },
  {
    spend: '$3,000',
    conversions: 78,
    revenue: '$6,942',
    profit: '$3,312',
  },
  {
    spend: '$5,000',
    conversions: 131,
    revenue: '$11,659',
    profit: '$5,520',
  },
];

// @component: CampaignValidationResults
export const CampaignValidationResult = () => {
  const [activeView, setActiveView] = useState<'strategy' | 'profitability'>('strategy');
  const [activeTab, setActiveTab] = useState('Strategic Angles');
  const [budget, setBudget] = useState(2500);
  const [expectedCPA, setExpectedCPA] = useState(35);
  const location = useLocation();
  const savedState = location.state || JSON.parse(localStorage.getItem('lastCampaign') || 'null');
  const aiData = savedState?.aiResult;
  const campaignInput = savedState?.campaignInput;
  const product = campaignInput?.product;
  const costs = campaignInput?.costs;

  const profit = aiData?.profitSimulation;
  const navigate = useNavigate();

  if (!aiData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-500 text-lg">
          No validation data found. Please generate a campaign first.
        </p>
      </div>
    );
  }

  const STRATEGIC_ANGLES: StrategicAngle[] = aiData.strategicAngles || [];
  const HEADLINES: HeadlineData[] = aiData.headlines || [];
  const UGC_HOOKS: UGCHook[] = aiData.ugcHooks || [];
  const PSYCHOLOGY: PsychologyPrinciple[] = aiData.psychology || [];
  console.log('first', STRATEGIC_ANGLES);
  const handleEditCampaign = () => {
    // In a real app, this would open a modal or navigate to a builder
    // For this demo, we'll reset to a "default" state or simulate a refresh
    if (
      confirm(
        'Are you sure you want to edit this campaign? This will reset your current simulations.'
      )
    ) {
      setBudget(2500);
      setExpectedCPA(35);
      setActiveView('strategy');
      setActiveTab('Strategic Angles');
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  };
  const handleExport = () => {
    const results = calculateResults();

    // Create CSV content
    let csvContent = 'data:text/csv;charset=utf-8,';

    // Section: Campaign Overview
    csvContent += 'SECTION,CAMPAIGN OVERVIEW\n';
    csvContent += 'Campaign Name,Quantum Commerce Q4\n';
    csvContent += 'Target Audience,SaaS Founders\n';
    csvContent += 'Selling Price,$2,499.00\n';
    csvContent += 'Profit Per Unit,$1,842.00\n\n';

    // Section: Strategic Angles
    csvContent += 'SECTION,STRATEGIC ANGLES\n';
    csvContent += 'Category,Title,Why It Works,Creative Direction\n';
    STRATEGIC_ANGLES.forEach(angle => {
      csvContent += `"${angle.category}","${angle.title}","${angle.whyItWorks.replace(/"/g, '""')}","${angle.creativeDirection.replace(/"/g, '""')}"\n`;
    });
    csvContent += '\n';

    // Section: Headlines
    csvContent += 'SECTION,HEADLINES\n';
    csvContent += 'Type,Text,Hook\n';
    HEADLINES.forEach(h => {
      csvContent += `"${h.type}","${h.text.replace(/"/g, '""')}","${h.hook.replace(/"/g, '""')}"\n`;
    });
    csvContent += '\n';

    // Section: UGC Hooks
    csvContent += 'SECTION,UGC HOOKS\n';
    csvContent += 'Angle,Script,Visual\n';
    UGC_HOOKS.forEach(u => {
      csvContent += `"${u.angle}","${u.script.replace(/"/g, '""')}","${u.visual.replace(/"/g, '""')}"\n`;
    });
    csvContent += '\n';

    // Section: Simulated Results
    csvContent += 'SECTION,SIMULATED RESULTS\n';
    csvContent += `Budget,$${budget}\n`;
    csvContent += `Target CPA,$${expectedCPA}\n`;
    csvContent += `Est. Conversions,${results.conversions}\n`;
    csvContent += `Est. Revenue,$${results.revenue}\n`;
    csvContent += `Net Profit,$${results.netProfit}\n`;
    csvContent += `Est. ROAS,${results.roas}x\n`;
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute(
      'download',
      `campaign-forge-export-${new Date().toISOString().split('T')[0]}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  const calculateResults = () => {
    if (!profit) {
      return {
        conversions: 0,
        revenue: 0,
        netProfit: 0,
        roas: 0,
      };
    }

    const conversions = expectedCPA > 0 ? Math.floor(budget / expectedCPA) : 0;

    const revenue = conversions * profit.sellingPrice;

    const netProfit = conversions * profit.unitProfit - budget;

    const roas = budget > 0 ? (revenue / budget).toFixed(2) : '0';

    return {
      conversions,
      revenue,
      netProfit,
      roas,
    };
  };

  const results = calculateResults();
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-32">
      {/* Top Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-1">
            <div className="flex gap-2 items-center ">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center ">
                <Layers className="text-white" size={20} />
              </div>
              <span className="text-md font-medium tracking-tight">
                Validra <span className="text-zinc-500 font-light">AI</span>
              </span>
            </div>

            <h1
              className="text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A]"
              style={{
                fontSize: '30px',
              }}
            >
              {product?.productName || 'Untitled Campaign'}
            </h1>
          </div>

          <div className="flex flex-wrap gap-4">
            {/* Target Audience */}
            <div className="min-w-[190px] rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm hover:shadow-md transition-all duration-200">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-indigo-100 flex items-center justify-center shrink-0">
                  <Target className="w-4 h-4 text-indigo-600" />
                </div>
                <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wide">
                  Audience
                </span>
              </div>

              <div className="group relative mt-2">
                <p className="text-sm font-semibold text-slate-800">
                  {product?.targetAudience
                    ? product.targetAudience.length > 12
                      ? product.targetAudience.slice(0, 12) + '...'
                      : product.targetAudience
                    : 'Not specified'}
                </p>

                {product?.targetAudience && (
                  <div
                    className="absolute left-0 top-full mt-2 
                        opacity-0 group-hover:opacity-100 
                        translate-y-1 group-hover:translate-y-0
                        transition-all duration-200 ease-out 
                        pointer-events-none z-50"
                  >
                    <div className="max-w-[260px] rounded-lg bg-slate-900 text-white text-xs px-3 py-2 shadow-xl whitespace-normal break-words">
                      {product.targetAudience}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Selling Price */}
            <div className="min-w-[170px] rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm hover:shadow-md transition-all duration-200">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-indigo-100 flex items-center justify-center">
                  <span className="text-indigo-600 text-sm font-bold">$</span>
                </div>
                <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wide">
                  Selling Price
                </span>
              </div>

              <p className="mt-2 text-sm font-semibold text-slate-900">
                ${costs?.sellingPrice?.toLocaleString() || '0'}
              </p>
            </div>

            {/* Profit Per Unit */}
            <div className="min-w-[170px] rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm hover:shadow-md transition-all duration-200">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-emerald-100 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-emerald-600" />
                </div>
                <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wide">
                  Profit / Unit
                </span>
              </div>

              <p className="mt-2 text-sm font-semibold text-emerald-600">
                ${profit?.unitProfit?.toLocaleString() || '0'}
              </p>
            </div>
          </div>
        </div>

        {/* View Switcher */}
        <div className="max-w-7xl mx-auto px-6 border-t border-slate-100">
          <div className="flex items-center gap-8 h-14">
            <button
              onClick={() => setActiveView('strategy')}
              className={`h-full flex items-center gap-2 px-1 border-b-2 transition-all text-sm font-semibold ${activeView === 'strategy' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
            >
              <Layout className="w-4 h-4" />
              <span>Creative Strategy</span>
            </button>
            <button
              onClick={() => setActiveView('profitability')}
              className={`h-full flex items-center gap-2 px-1 border-b-2 transition-all text-sm font-semibold ${activeView === 'profitability' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Profitability Simulator</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 pt-10">
        <AnimatePresence mode="wait">
          {activeView === 'strategy' && (
            <motion.section
              key="strategy"
              initial={{
                opacity: 0,
                x: -10,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              exit={{
                opacity: 0,
                x: 10,
              }}
              transition={{
                duration: 0.2,
              }}
              className="space-y-6"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                    Creative Strategy & Angles
                  </h2>
                  <p className="text-slate-500">
                    Messaging frameworks generated for this specific campaign architecture.
                  </p>
                </div>
                <div className="flex p-1 bg-slate-100 rounded-xl border border-slate-200 overflow-x-auto whitespace-nowrap no-scrollbar">
                  {['Strategic Angles', 'Headlines', 'UGC Hooks', 'Messaging Psychology'].map(
                    tab => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all ${activeTab === tab ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                      >
                        {tab}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {activeTab === 'Strategic Angles' &&
                  STRATEGIC_ANGLES.map(angle => (
                    <div
                      key={angle.id}
                      className="group relative bg-white p-6 rounded-2xl border border-slate-200 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300 flex flex-col h-full"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${angle.category === 'Fear' ? 'bg-orange-50 text-orange-600' : angle.category === 'Logical' ? 'bg-blue-50 text-blue-600' : angle.category === 'Aspirational' ? 'bg-purple-50 text-purple-600' : 'bg-emerald-50 text-emerald-600'}`}
                        >
                          {angle.category}
                        </span>
                        <button className="text-slate-300 hover:text-indigo-600 transition-colors">
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                      <h3 className="text-base font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
                        {angle.title}
                      </h3>
                      <div className="space-y-4 flex-grow">
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                            Why It Works
                          </span>
                          <p className="text-xs leading-relaxed text-slate-600">
                            {angle.whyItWorks}
                          </p>
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                            Creative Direction
                          </span>
                          <p className="text-xs italic leading-relaxed text-slate-500">
                            {angle.creativeDirection}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}

                {activeTab === 'Headlines' &&
                  HEADLINES.map(headline => (
                    <div
                      key={headline.id}
                      className="group bg-white p-6 rounded-2xl border border-slate-200 hover:border-indigo-200 hover:shadow-lg transition-all flex flex-col h-full"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <span className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full text-[10px] font-bold uppercase tracking-wider">
                          {headline.type}
                        </span>
                        <button className="text-slate-300 hover:text-indigo-600 transition-colors">
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                      <h3 className="text-base font-bold text-slate-900 mb-4 flex-grow leading-tight">
                        "{headline.text}"
                      </h3>
                      <div className="pt-4 border-t border-slate-50">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                          Psychological Hook
                        </span>
                        <p className="text-xs font-semibold text-indigo-600">{headline.hook}</p>
                      </div>
                    </div>
                  ))}

                {activeTab === 'UGC Hooks' &&
                  UGC_HOOKS.map(hook => (
                    <div
                      key={hook.id}
                      className="group bg-white p-6 rounded-2xl border border-slate-200 hover:border-indigo-200 hover:shadow-lg transition-all flex flex-col h-full"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-bold uppercase tracking-wider">
                          {hook.angle}
                        </span>
                        <button className="text-slate-300 hover:text-indigo-600 transition-colors">
                          <MessageSquare className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="space-y-4 flex-grow">
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                            Script Hook
                          </span>
                          <p className="text-xs font-bold text-slate-900 leading-relaxed">
                            "{hook.script}"
                          </p>
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                            Visual Direction
                          </span>
                          <p className="text-xs text-slate-500 italic">{hook.visual}</p>
                        </div>
                      </div>
                    </div>
                  ))}

                {activeTab === 'Messaging Psychology' &&
                  PSYCHOLOGY.map(item => (
                    <div
                      key={item.id}
                      className="group bg-white p-6 rounded-2xl border border-slate-200 hover:border-indigo-200 hover:shadow-lg transition-all flex flex-col h-full"
                    >
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-6 h-6 rounded-lg bg-indigo-50 flex items-center justify-center">
                          <Sparkles className="w-3 h-3 text-indigo-600" />
                        </div>
                        <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                          {item.principle}
                        </span>
                      </div>
                      <div className="space-y-4 flex-grow">
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                            Strategic Application
                          </span>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {item.application}
                          </p>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                            Implementation
                          </span>
                          <p className="text-[11px] font-medium text-slate-500 leading-tight">
                            {item.example}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </motion.section>
          )}

          {activeView === 'profitability' && (
            <motion.section
              key="profitability"
              initial={{
                opacity: 0,
                x: -10,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              exit={{
                opacity: 0,
                x: 10,
              }}
              transition={{
                duration: 0.2,
              }}
              className="space-y-8"
            >
              <div className="space-y-1">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                  Profitability Validation
                </h2>
                <p className="text-slate-500">
                  Real-time simulation based on unit economics and market-average traffic costs.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Column: Core Metrics */}
                <div className="lg:col-span-4 space-y-4">
                  <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden h-full">
                    <div className="absolute top-0 right-0 p-4 opacity-5">
                      <DollarSign className="w-24 h-24 text-indigo-600" />
                    </div>
                    <div className="grid grid-cols-2 gap-y-12">
                      <div>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">
                          Total Cost
                        </span>
                        <p className="text-3xl font-bold text-slate-900">
                          ${profit?.totalCostPerUnit?.toLocaleString() || 0}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">
                          Unit Profit
                        </span>
                        <p className="text-3xl font-bold text-emerald-600">
                          ${profit?.unitProfit?.toLocaleString() || 0}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">
                          Break-even CPA
                        </span>
                        <p className="text-3xl font-bold text-indigo-600">
                          ${profit?.breakEvenCPA?.toLocaleString() || 0}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">
                          Min. ROAS
                        </span>
                        <p className="text-3xl font-bold text-indigo-600">
                          {profit?.targetROAS || 0}x{' '}
                        </p>
                      </div>
                    </div>
                    <div className="mt-12 pt-8 border-t border-slate-100">
                      <div className="flex items-center gap-2 text-slate-500 text-xs">
                        <Info className="w-4 h-4" />
                        <span>
                          Includes ${costs?.costOfGoods}, ${costs?.shippingCost} Shipping, $
                          {costs?.transactionFees} Fees.
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Simulator */}
                <div className="lg:col-span-8 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <label className="text-sm font-bold text-slate-700">
                            Monthly Ad Budget
                          </label>
                          <span className="text-sm font-bold text-indigo-600">
                            ${budget.toLocaleString()}
                          </span>
                        </div>
                        <input
                          type="range"
                          min="500"
                          max="10000"
                          step="500"
                          value={budget}
                          onChange={e => setBudget(parseInt(e.target.value))}
                          className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">Target CPA ($)</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <DollarSign className="h-4 w-4 text-slate-400" />
                          </div>
                          <input
                            type="number"
                            value={expectedCPA}
                            onChange={e => setExpectedCPA(parseInt(e.target.value))}
                            className="block w-full pl-10 pr-3 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-900"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="bg-indigo-50/50 rounded-2xl p-6 border border-indigo-100/50 flex flex-col justify-between">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block mb-1">
                            Est. Conversions
                          </span>
                          <p className="text-xl font-bold text-indigo-900">{results.conversions}</p>
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block mb-1">
                            Est. Revenue
                          </span>
                          <p className="text-xl font-bold text-indigo-900">
                            ${results.revenue.toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block mb-1">
                            Net Profit
                          </span>
                          <p className="text-xl font-bold text-indigo-900">
                            ${results.netProfit.toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block mb-1">
                            Est. ROAS
                          </span>
                          <p className="text-xl font-bold text-indigo-900">{results.roas}x</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="overflow-hidden border border-slate-100 rounded-xl">
                    <table className="w-full text-left">
                      <thead className="bg-slate-50 border-b border-slate-100">
                        <tr>
                          <th className="px-4 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                            Monthly Spend
                          </th>
                          <th className="px-4 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                            Orders
                          </th>
                          <th className="px-4 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                            Revenue
                          </th>
                          <th className="px-4 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                            Net Profit
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {PROJECTIONS.map((row, idx) => (
                          <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                            <td className="px-4 py-3 text-sm font-bold text-slate-900">
                              {row.spend}
                            </td>
                            <td className="px-4 py-3 text-sm text-slate-600">{row.conversions}</td>
                            <td className="px-4 py-3 text-sm text-slate-600">{row.revenue}</td>
                            <td className="px-4 py-3 text-sm font-bold text-emerald-600">
                              {row.profit}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Sticky Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-slate-200 py-4 px-6 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="hidden md:flex items-center gap-2 text-slate-500">
            <Sparkles className="w-4 h-4 text-indigo-500" />
            <span className="text-xs font-medium">Validation complete. Ready for scale.</span>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <button
              onClick={handleExport}
              className="flex-1 md:flex-none px-6 py-3 text-sm font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-all flex items-center justify-center gap-2 border border-slate-200"
            >
              <Download className="w-4 h-4" />
              <span>Export Assets</span>
            </button>
            <button
              onClick={() => navigate('/validate-campaign')}
              className="flex-[2] md:flex-none px-8 py-3 bg-indigo-600 text-white text-sm font-bold rounded-xl shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:shadow-indigo-300 transition-all flex items-center justify-center gap-2"
            >
              <span>Start New Validation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
