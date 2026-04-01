"use client";

import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-transparent" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-accent/10 rounded-full blur-3xl opacity-30" />
      
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in opacity-0">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-card-border mb-8">
            <span className="w-2 h-2 rounded-full bg-safe animate-pulse" />
            <span className="text-sm text-muted">Trusted by 10,000+ DeFi users</span>
          </div>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6 animate-fade-in opacity-0 delay-100">
          Understand every crypto
          <br />
          <span className="gradient-text">transaction before you sign</span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg sm:text-xl text-muted mb-10 animate-fade-in opacity-0 delay-200">
          DeCypher intercepts transactions and translates complex smart contract calldata 
          into clear, human-readable explanations in real time — powered by a local LLM 
          that never shares your data.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in opacity-0 delay-300">
          <a
            href="#install"
            className="group flex items-center gap-2 px-8 py-4 bg-accent hover:bg-accent-light text-white font-medium rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-accent/25"
          >
            Install Extension
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#demo"
            className="group flex items-center gap-2 px-8 py-4 bg-card hover:bg-card-border border border-card-border text-foreground font-medium rounded-xl transition-all duration-300"
          >
            <Play className="w-4 h-4" />
            View Demo
          </a>
        </div>

        <div className="mt-20 animate-fade-in-up opacity-0 delay-500">
          <div className="relative mx-auto max-w-4xl">
            <div className="gradient-border p-1">
              <div className="bg-card rounded-[0.875rem] p-4 sm:p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-danger" />
                  <div className="w-3 h-3 rounded-full bg-caution" />
                  <div className="w-3 h-3 rounded-full bg-safe" />
                  <span className="ml-2 text-xs text-muted font-mono">DeCypher Extension</span>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-background/50 rounded-lg p-4 border border-card-border">
                    <p className="text-xs text-muted mb-2 font-mono">Raw Transaction</p>
                    <code className="text-xs sm:text-sm text-accent-light font-mono break-all">
                      0xa9059cbb000000000000000000000000
                      <span className="text-danger">dead</span>beef...
                      ffffffffffffffffffffffffffffffff
                    </code>
                  </div>
                  <div className="bg-background/50 rounded-lg p-4 border border-card-border">
                    <p className="text-xs text-muted mb-2 font-mono">DeCypher Translation</p>
                    <p className="text-sm sm:text-base text-foreground">
                      <span className="text-danger font-semibold">⚠️ Critical Risk:</span> You are granting 
                      <span className="text-warning font-semibold"> unlimited </span> 
                      spending permission to an unverified contract.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
