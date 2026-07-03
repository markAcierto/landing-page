import React from 'react';
import GlassCard from '@/components/ui/GlassCard';
import { Briefcase } from 'lucide-react';

const projects = [
  {
    title: "Enterprise RAG Architecture",
    desc: "Built a multi-source retrieval system for a logistics firm, reducing hallucination by 40%.",
    tag: "Data Engineering"
  },
  {
    title: "Agentic Workflow Automation",
    desc: "Deployed an autonomous agent fleet to manage customer support tickets with 90% resolution rate.",
    tag: "LLM Orchestration"
  },
  {
    title: "Custom Model Fine-tuning",
    desc: "Fine-tuned a Llama-3 model on 50k+ technical manuals for a specialized manufacturing client.",
    tag: "Model Fine-tuning"
  },
  {
    title: "Cloud Infrastructure Scale",
    desc: "Architected a GPU-cluster scaling system for high-throughput inference on AWS.",
    tag: "Cloud Infrastructure"
  }
];

export default function ProofOfWork() {
  return (
    <div className="mt-32 mb-20 w-full max-w-6xl">
      <h2 className="text-3xl font-bold mb-10 text-center">Proof of Work</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((p, i) => (
          <GlassCard key={i} className="hover:border-white/40 transition-all group">
            <div className="flex justify-between items-start mb-4">
              <Briefcase className="text-cyan-400" size={24} />
              <span className="text-xs font-bold bg-white/10 px-2 py-1 rounded border border-white/20">
                {p.tag}
              </span>
            </div>
            <h3 className="text-xl font-bold mb-2 group-hover:text-cyan-300 transition-colors">{p.title}</h3>
            <p className="text-white/70">{p.desc}</p>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
