'use client';

import React, { useState } from 'react';
import {
  DollarSign,
  TrendingUp,
  Target,
  Layers,
  Briefcase,
  ChevronDown,
  Rocket,
  Sparkles,
  Zap,
  Shield,
  Cpu,
  Info,
  Globe,
  Coins,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { LoadingPage } from '@/components/generated/LoadingPage';
import { useNavigate } from 'react-router-dom';

// --- Types ---
type TrafficSource = 'Facebook' | 'TikTok' | 'Google' | 'Native';
interface ProductDetails {
  productName: string;
  description: string;
  targetAudience: string;
  painPoint: string;
  uniqueMechanism?: string;
}
interface CostStructure {
  sellingPrice: number;
  costOfGoods: number;
  shippingCost: number;
  transactionFees: number;
}
interface TrafficSetup {
  source: TrafficSource;
  dailyBudget: number;
}

// --- Constants ---
const TRAFFIC_SOURCES: TrafficSource[] = ['Facebook', 'TikTok', 'Google', 'Native'];

// --- Sub-components ---

const SectionHeader = ({
  icon: Icon,
  title,
  subtitle,
  colorClass,
}: {
  icon: any;
  title: string;
  subtitle: string;
  colorClass: string;
}) => (
  <div className="flex items-center gap-4 mb-8">
    <div className={`p-2.5 rounded-xl shadow-sm ${colorClass} bg-white border border-slate-100`}>
      <Icon size={20} className="text-slate-700" />
    </div>
    <div>
      <h2 className="text-lg font-bold text-slate-900 tracking-tight leading-none mb-1">{title}</h2>
      <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">{subtitle}</p>
    </div>
  </div>
);
const FormField = ({
  label,
  children,
  hint,
}: {
  label: string;
  children: React.ReactNode;
  hint?: string;
}) => (
  <div className="space-y-1.5">
    <div className="flex items-center justify-between px-1">
      <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">{label}</label>
      {hint && (
        <div className="group relative">
          <Info
            size={12}
            className="text-slate-300 cursor-help transition-colors group-hover:text-indigo-400"
          />
          <div className="absolute bottom-full right-0 mb-2 w-48 p-2 bg-slate-900 text-[10px] text-white rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 pointer-events-none shadow-xl">
            {hint}
          </div>
        </div>
      )}
    </div>
    {children}
  </div>
);

// @component: ValidateCampaign
export const ValidateCampaign = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [product, setProduct] = useState<ProductDetails>({
    productName: '',
    description: '',
    targetAudience: '',
    painPoint: '',
    uniqueMechanism: '',
  });
  const [costs, setCosts] = useState<CostStructure>({
    sellingPrice: 0,
    costOfGoods: 0,
    shippingCost: 0,
    transactionFees: 0,
  });
  const [traffic, setTraffic] = useState<TrafficSetup>({
    source: 'Facebook',
    dailyBudget: 0,
  });
  const [isHovered, setIsHovered] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  if (loading) {
    return <LoadingPage />;
  }

  const handleProductChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProduct(prev => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleCostChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCosts(prev => ({
      ...prev,
      [name]: parseFloat(value) || 0,
    }));
  };
  const handleTrafficChange = (name: string, value: any) => {
    setTraffic(prev => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(
        import.meta.env.VITE_API_URL + "/api/validate",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ product, costs, traffic })
        }
      );
      const result = await response.json();

      if (result.success) {
        navigate('/campaign-validation-result', {
          state: {
            aiResult: result.data,
            campaignInput: {
              product,
              costs,
              traffic,
            },
          },
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const inputStyles =
    'w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500/50 transition-all outline-none text-slate-700 placeholder:text-slate-300 font-medium text-sm';
  const cardStyles =
    'bg-white border border-slate-200/60 rounded-[2rem] p-8 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.1)] transition-all duration-500 relative overflow-hidden';
  return (
    <div className="min-h-screen bg-[#FDFDFF] text-slate-900 selection:bg-indigo-100 selection:text-indigo-700 font-sans">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-15%] left-[-10%] w-[50%] h-[50%] bg-gradient-to-br from-indigo-50/40 to-transparent rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-gradient-to-tl from-blue-50/40 to-transparent rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 py-12 lg:py-20">
        {/* Navigation / Progress */}
        <nav className="flex items-center justify-between mb-16">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center ">
              <Layers className="text-white" size={20} />
            </div>

            <span className="text-md font-medium tracking-tight ">
              Validra <span className="text-zinc-500 font-light">AI</span>
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-2 px-4 py-1.5 bg-slate-100/50 border border-slate-200 rounded-full">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              AI Engine Online
            </span>
          </div>
        </nav>

        {/* Header */}
        <header className="mb-20 text-center max-w-3xl mx-auto">
          <motion.div
            initial={{
              opacity: 0,
              y: 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
            }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100/50 text-indigo-600 text-[10px] font-black uppercase tracking-[0.2em] mb-6 shadow-sm">
              <Sparkles size={12} />
              <span>Strategy Engine</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-black text-slate-900 tracking-tight mb-6">
              Validate{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-500">
                New Campaign
              </span>
            </h1>
            <p className="text-lg text-slate-500 leading-relaxed">
              Synthesize high-converting ad angles and calculate break-even metrics using our
              proprietary AI marketing engine.
            </p>
          </motion.div>
        </header>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Main Product Card */}
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.7,
                delay: 0.1,
              }}
              className="h-full"
            >
              <div className={`${cardStyles} h-full`}>
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-indigo-50/50 rounded-full blur-2xl" />

                <SectionHeader
                  icon={Briefcase}
                  title="Product Intelligence"
                  subtitle="Core Offering Analysis"
                  colorClass="shadow-indigo-100"
                />

                <div className="grid gap-6">
                  <FormField label="Product Name" hint="How should AI refer to your product?">
                    <input
                      type="text"
                      name="productName"
                      value={product.productName}
                      onChange={handleProductChange}
                      placeholder="e.g. Aura Sleep Mask"
                      className={inputStyles}
                      required
                    />
                  </FormField>

                  <FormField
                    label="Deep Description"
                    hint="Explain the core value proposition in detail."
                  >
                    <textarea
                      name="description"
                      rows={5}
                      value={product.description}
                      onChange={handleProductChange}
                      placeholder="What makes this product a must-have? Focus on the transformation..."
                      className={`${inputStyles} resize-none`}
                      required
                    />
                  </FormField>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <FormField label="Target Audience">
                      <input
                        type="text"
                        name="targetAudience"
                        value={product.targetAudience}
                        onChange={handleProductChange}
                        placeholder="e.g. Stressed professionals"
                        className={inputStyles}
                        required
                      />
                    </FormField>
                    <FormField label="Core Pain Point">
                      <input
                        type="text"
                        name="painPoint"
                        value={product.painPoint}
                        onChange={handleProductChange}
                        placeholder="e.g. Difficulty unwinding"
                        className={inputStyles}
                        required
                      />
                    </FormField>
                  </div>

                  <FormField
                    label="Unique Mechanism (Optional)"
                    hint="The secret sauce or specific tech behind the result."
                  >
                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 transition-colors group-focus-within:text-indigo-500">
                        <Shield size={16} />
                      </div>
                      <input
                        type="text"
                        name="uniqueMechanism"
                        value={product.uniqueMechanism}
                        onChange={handleProductChange}
                        placeholder="e.g. 3D Eye-Pressure-Free Tech"
                        className={`${inputStyles} pl-11`}
                      />
                    </div>
                  </FormField>
                </div>
              </div>
            </motion.div>

            {/* Right Column Container */}
            <div className="flex flex-col gap-8 h-full">
              {/* Cost Structure Card */}
              <motion.div
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.7,
                  delay: 0.2,
                }}
                className={`${cardStyles} flex-1`}
              >
                <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-emerald-50/50 rounded-full blur-xl" />

                <SectionHeader
                  icon={Coins}
                  title="Unit Economics"
                  subtitle="Profitability Matrix"
                  colorClass="shadow-emerald-100"
                />

                <div className="grid grid-cols-2 gap-x-4 gap-y-6">
                  <FormField label="Price">
                    <div className="relative group">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold">
                        $
                      </span>
                      <input
                        type="number"
                        name="sellingPrice"
                        step="0.01"
                        value={costs.sellingPrice || ''}
                        onChange={handleCostChange}
                        placeholder="0.00"
                        className={`${inputStyles} pl-8`}
                        required
                      />
                    </div>
                  </FormField>
                  <FormField label="COGS">
                    <div className="relative group">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold">
                        $
                      </span>
                      <input
                        type="number"
                        name="costOfGoods"
                        step="0.01"
                        value={costs.costOfGoods || ''}
                        onChange={handleCostChange}
                        placeholder="0.00"
                        className={`${inputStyles} pl-8`}
                        required
                      />
                    </div>
                  </FormField>
                  <FormField label="Shipping">
                    <div className="relative group">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold">
                        $
                      </span>
                      <input
                        type="number"
                        name="shippingCost"
                        step="0.01"
                        value={costs.shippingCost || ''}
                        onChange={handleCostChange}
                        placeholder="0.00"
                        className={`${inputStyles} pl-8`}
                      />
                    </div>
                  </FormField>
                  <FormField label="Fees">
                    <div className="relative group">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold">
                        $
                      </span>
                      <input
                        type="number"
                        name="transactionFees"
                        step="0.01"
                        value={costs.transactionFees || ''}
                        onChange={handleCostChange}
                        placeholder="0.00"
                        className={`${inputStyles} pl-8`}
                      />
                    </div>
                  </FormField>
                </div>

                <div className="mt-8 flex items-center gap-3 p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100/50 group/tip">
                  <div className="flex-shrink-0 w-8 h-8 rounded-xl bg-white flex items-center justify-center border border-indigo-100 shadow-sm text-indigo-600 transition-transform group-hover/tip:rotate-12">
                    <Zap size={14} />
                  </div>
                  <p className="text-[11px] text-slate-500 font-bold uppercase tracking-tight leading-snug">
                    Accurate inputs yield precise{' '}
                    <span className="text-indigo-600">break-even</span> predictions
                  </p>
                </div>
              </motion.div>

              {/* Traffic Card */}
              <motion.div
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.7,
                  delay: 0.3,
                }}
                className={cardStyles}
              >
                <SectionHeader
                  icon={Globe}
                  title="Growth Engine"
                  subtitle="Scale Parameters"
                  colorClass="shadow-blue-100"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <FormField label="Traffic Channel">
                    <div className="relative group">
                      <select
                        value={traffic.source}
                        onChange={e => handleTrafficChange('source', e.target.value)}
                        className={`${inputStyles} appearance-none pr-10 cursor-pointer`}
                      >
                        {TRAFFIC_SOURCES.map(source => (
                          <option key={source} value={source}>
                            {source} Ads
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none transition-transform group-focus-within:rotate-180"
                        size={16}
                      />
                    </div>
                  </FormField>

                  <FormField label="Daily Ad Spend">
                    <div className="relative group">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold">
                        $
                      </span>
                      <input
                        type="number"
                        name="dailyBudget"
                        step="1"
                        value={traffic.dailyBudget || ''}
                        onChange={e => handleTrafficChange('dailyBudget', e.target.value)}
                        placeholder="e.g. 100"
                        className={`${inputStyles} pl-8`}
                        required
                      />
                    </div>
                  </FormField>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Action Area */}
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.4,
            }}
            className="pt-12 flex flex-col items-center gap-6"
          >
            <button
              type="submit"
              disabled={isSubmitting}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="group relative h-20 px-16 flex items-center justify-center bg-slate-950 text-white rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.15)] hover:shadow-indigo-500/25 active:scale-[0.98] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden"
            >
              {/* Dynamic Gradient Background */}
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative flex items-center gap-4">
                <AnimatePresence mode="wait">
                  {isSubmitting ? (
                    <motion.div
                      key="loading"
                      initial={{
                        opacity: 0,
                        scale: 0.8,
                      }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                      }}
                      exit={{
                        opacity: 0,
                        scale: 0.8,
                      }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span className="text-xl font-bold tracking-tight">Processing Matrix...</span>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="default"
                      initial={{
                        opacity: 0,
                        scale: 0.8,
                      }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                      }}
                      exit={{
                        opacity: 0,
                        scale: 0.8,
                      }}
                      className="flex items-center gap-4"
                    >
                      <Rocket
                        size={24}
                        className={`transition-transform duration-500 ${isHovered ? '-translate-y-1 translate-x-1' : ''}`}
                      />
                      <span className="text-xl font-extrabold tracking-tight">
                        Generate Strategy & Validate
                      </span>
                      <Sparkles size={20} className="animate-pulse text-indigo-200" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Shimmer Effect */}
              <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-20deg]" />
            </button>

            <div className="flex items-center gap-4 py-2 px-5 bg-slate-50 border border-slate-100 rounded-full">
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <div
                    key={i}
                    className="w-6 h-6 rounded-full border-2 border-white bg-slate-200 overflow-hidden"
                  >
                    <img
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 10}`}
                      alt="User"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">
                Trusted by <span className="text-slate-900 font-black">2,400+</span> Media Buyers
              </p>
            </div>
          </motion.div>
        </form>

        {/* Footer */}
        <footer className="mt-32 pt-12 border-t border-slate-100">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6 text-slate-300 font-black text-xs tracking-[0.3em]">
              <span>POWERED BY</span>
              <div className="flex items-center gap-2 text-slate-900">
                <Cpu size={14} className="text-indigo-500" />
                <span>NVIDIA H100</span>
              </div>
            </div>
            <div className="text-slate-400 text-[10px] font-bold uppercase tracking-widest flex items-center gap-4">
              <a href="#" className="hover:text-indigo-600 transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-indigo-600 transition-colors">
                Documentation
              </a>
              <span className="opacity-30">|</span>
              <span>© {new Date().getFullYear()} ADFORGE AI INC</span>
            </div>
          </div>
        </footer>
      </div>

      <style>{`
        @font-face {
          font-family: 'Geist';
          src: url('https://cdn.jsdelivr.net/font/geist/Geist-Variable.woff2') format('woff2');
        }
        body {
          font-family: 'Geist', sans-serif;
        }
      `}</style>
    </div>
  );
};
