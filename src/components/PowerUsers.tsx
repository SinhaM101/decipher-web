"use client";

import { Zap, TrendingUp, Lock, Layers } from "lucide-react";

const features = [
  {
    icon: TrendingUp,
    title: "Built for Traders",
    description: "Decode complex multi-step swaps, flash loans, and arbitrage transactions instantly.",
  },
  {
    icon: Layers,
    title: "DeFi Native",
    description: "Understand yield strategies, liquidity provisions, and protocol interactions at a glance.",
  },
  {
    icon: Lock,
    title: "Permission Clarity",
    description: "See exactly what access you're granting — no more hidden approvals or unexpected delegations.",
  },
  {
    icon: Zap,
    title: "High-Stakes Ready",
    description: "Reduce risk in time-sensitive environments where every signature matters.",
  },
];

export default function PowerUsers() {
  return (
    <section className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 mb-6">
              <Zap className="w-4 h-4 text-accent" />
              <span className="text-sm text-accent font-medium">For Power Users</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              More than beginner-friendly
            </h2>
            <p className="text-muted text-lg mb-8">
              DeCypher isn&apos;t just for newcomers. It&apos;s built for traders, DeFi power users, 
              and anyone operating in high-stakes environments where understanding every 
              transaction is critical.
            </p>
            <div className="space-y-4">
              {features.map((feature) => (
                <div key={feature.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-card border border-card-border flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{feature.title}</h3>
                    <p className="text-muted text-sm">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="gradient-border p-1">
              <div className="bg-card rounded-[0.875rem] p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  <span className="text-sm text-muted font-mono">Complex Transaction Decoded</span>
                </div>
                <div className="space-y-4">
                  <div className="bg-background rounded-lg p-4 border border-card-border">
                    <p className="text-xs text-muted mb-2">Transaction Type</p>
                    <p className="font-semibold text-accent-light">Flash Loan Arbitrage</p>
                  </div>
                  <div className="bg-background rounded-lg p-4 border border-card-border">
                    <p className="text-xs text-muted mb-2">Steps Detected</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-accent/20 text-accent text-xs flex items-center justify-center">1</span>
                        <span>Borrow 1000 USDC from Aave</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-accent/20 text-accent text-xs flex items-center justify-center">2</span>
                        <span>Swap USDC → ETH on Uniswap</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-accent/20 text-accent text-xs flex items-center justify-center">3</span>
                        <span>Swap ETH → USDC on Sushiswap</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-accent/20 text-accent text-xs flex items-center justify-center">4</span>
                        <span>Repay loan + 0.09% fee</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-3 bg-safe/10 border border-safe/20 rounded-lg">
                    <span className="text-safe">✓</span>
                    <span className="text-sm text-safe">Profit: ~$12.50 after fees</span>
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
