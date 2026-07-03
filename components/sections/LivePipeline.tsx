"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const steps = [
  { id: 1, name: 'Ingestion', desc: 'Raw Data Collection' },
  { id: 2, name: 'Processing', desc: 'Cleaning & Normalization' },
  { id: 3, name: 'Inference', desc: 'LLM Reasoning' },
  { id: 4, name: 'Output', desc: 'Actionable Insights' },
];

export default function LivePipeline() {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setCurrentStep(0);
    }
  };

  return (
    <div className="mt-20 p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
      <h2 className="text-3xl font-bold mb-8">Live Pipeline Visualizer</h2>
      <div className="relative flex justify-between items-center w-full max-w-4xl mx-auto">
        {steps.map((step, index) => (
          <React.Fragment key={step.id}>
            <motion.div
              animate={currentStep === index ? { scale: 1.1, boxShadow: "0 0 20px rgba(6, 182, 212, 0.5)" } : {}}
              className={`flex flex-col items-center p-4 rounded-2xl border transition-colors ${
                currentStep === index ? 'bg-white/20 border-cyan-400' : 'bg-white/5 border-white/10'
              }`}
            >
              <div className={`w-4 h-4 rounded-full mb-2 ${currentStep === index ? 'bg-cyan-400' : 'bg-white/20'}`} />
              <span className="font-bold text-sm">{step.name}</span>
              <p className="text-[10px] text-white/60">{step.desc}</p>
            </motion.div>

            {index < steps.length - 1 && (
              <motion.div
                className="flex-1 h-[2px] bg-white/10 relative"
                animate={currentStep === index ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="absolute right-0 -top-1 w-2 h-2 bg-cyan-400 rounded-full" />
              </motion.div>
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <button
          onClick={handleNext}
          className="px-6 py-2 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-full transition-all flex items-center gap-2"
        >
          Run Pipeline <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
