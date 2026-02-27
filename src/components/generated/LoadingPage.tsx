"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Circle } from "lucide-react";
import { cn } from "../../lib/utils";

const steps = [
  "Analyzing audience psychology...",
  "Building emotional angles...",
  "Structuring high-converting hooks...",
  "Calculating break-even metrics...",
];

export const LoadingPage = () => {
  const [currentStep, setCurrentStep] = useState(0);

  // Rotate messages every 2s
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % steps.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-white">
      
      {/* Background Glow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.08),transparent_70%)]" />

        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-indigo-100/40 blur-[120px]"
        />

        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] rounded-full bg-purple-100/40 blur-[120px]"
        />
      </motion.div>

      <div className="relative z-10 w-full max-w-md px-6 flex flex-col items-center">

        {/* AI Badge */}
        <div className="mb-14 relative">
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 bg-indigo-500 rounded-full blur-xl"
          />
          <div className="relative bg-white border border-indigo-100 px-4 py-1.5 rounded-full flex items-center gap-2 shadow-sm">
            <Sparkles className="text-indigo-600" size={16} />
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              AI Processing
            </span>
          </div>
        </div>

        {/* Infinite Spinner */}
        <div className="relative w-40 h-40 mb-14">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
            className="w-full h-full rounded-full border-4 border-indigo-100 border-t-indigo-600"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <Sparkles className="text-indigo-600 animate-pulse" size={28} />
          </div>
        </div>

        {/* Dynamic Step Messaging */}
        <div className="w-full space-y-4">
          {steps.map((step, index) => {
            const isActive = index === currentStep;

            return (
              <motion.div
                key={index}
                animate={{
                  opacity: isActive ? 1 : 0.3,
                  scale: isActive ? 1.02 : 1,
                }}
                className={cn(
                  "flex items-center gap-4 p-4 rounded-2xl transition-all duration-500",
                  isActive
                    ? "bg-indigo-50/50 border border-indigo-100/50"
                    : "bg-transparent border border-transparent"
                )}
              >
                <div className="flex-shrink-0">
                  {isActive ? (
                    <motion.div
                      animate={{ opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="text-indigo-600"
                    >
                      <Circle size={20} fill="currentColor" fillOpacity={0.2} />
                    </motion.div>
                  ) : (
                    <Circle size={20} className="text-gray-200" />
                  )}
                </div>

                <span
                  className={cn(
                    "text-sm font-medium transition-colors duration-500",
                    isActive ? "text-gray-900" : "text-gray-300"
                  )}
                >
                  {step}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-xs text-gray-400 font-medium tracking-wide">
            GENERATING YOUR HIGH-CONVERTING ASSETS
          </p>
        </div>
      </div>
    </div>
  );
};
