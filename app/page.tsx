"use client";

import React from 'react';
import MeshGradient from '@/components/visuals/MeshGradient';
import NeuralParticles from '@/components/visuals/NeuralParticles';
import GlassCard from '@/components/ui/GlassCard';
import { motion } from 'framer-motion';
import LivePipeline from '@/components/sections/LivePipeline';
import ProofOfWork from '@/components/sections/ProofOfWork';

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-x-hidden text-white bg-[#020617]">
      <MeshGradient />
      <NeuralParticles />

      <div className="relative z-10 flex flex-col items-center justify-start min-h-screen p-4 text-center">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="pt-32 pb-20 px-4"
        >
          <h1 className="text-6xl md:text-8xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-white/80 to-white/50">
            Orchestrating the <br /> Intelligence of Tomorrow.
          </h1>
          <p className="text-xl md:text-2xl max-w-2xl mx-auto mb-10 text-white/70">
            High-performance Data & AI Virtual Assistance for complex engineering workflows.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              Book a Demo
            </button>
            <button className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 font-bold rounded-full hover:bg-white/20 transition-all">
              View Case Studies
            </button>
          </div>
        </motion.div>

        {/* Capabilities Grid */}
        <div className="w-full max-w-6xl px-4 mb-32">
          <GlassCard className="border-white/5 py-12">
            <h2 className="text-3xl font-bold mb-10 text-center">Technical Capabilities</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {['LLM Orchestration', 'Data Engineering', 'Model Fine-tuning', 'Cloud Infrastructure'].map((item, i) => (
                <motion.div
                  whileHover={{ y: -5 }}
                  key={i}
                  className="p-6 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <h3 className="font-bold text-lg">{item}</h3>
                  <p className="text-sm text-white/60 mt-2">Expert-level automation and deployment workflows.</p>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Interactive Section */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 mb-32">
        <LivePipeline />
      </div>

      {/* Portfolio Section */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 mb-40">
        <ProofOfWork />
      </div>
    </main>
  );
}
