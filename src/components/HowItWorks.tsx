"use client";

import { MousePointerClick, Cpu, ShieldCheck } from "lucide-react";

const steps = [
  {
    icon: MousePointerClick,
    step: "01",
    title: "Initiate Transaction",
    description: "You click to sign a transaction in your wallet or dApp — business as usual.",
  },
  {
    icon: Cpu,
    step: "02",
    title: "Intercept & Decode",
    description: "DeCypher intercepts the calldata and decodes it using on-chain contract ABIs.",
  },
  {
    icon: ShieldCheck,
    step: "03",
    title: "Explain & Alert",
    description: "A local LLM generates a plain English explanation with risk classification.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            How it works
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Three simple steps between you and complete transaction clarity.
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-card-border to-transparent -translate-y-1/2" />
          
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => (
              <div key={step.step} className="relative">
                <div className="bg-card border border-card-border rounded-2xl p-8 hover:border-accent/50 transition-all duration-300 h-full">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center">
                      <step.icon className="w-7 h-7 text-accent" />
                    </div>
                    <span className="text-4xl font-bold text-card-border">{step.step}</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-muted">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-6 w-12 h-12 bg-background border border-card-border rounded-full flex items-center justify-center -translate-y-1/2 z-10">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
