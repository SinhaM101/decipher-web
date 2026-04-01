"use client";

import { Shield, ExternalLink, Copy } from "lucide-react";

export default function Demo() {
  return (
    <section id="demo" className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            See it in action
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            This is what DeCypher looks like when it intercepts a transaction.
          </p>
        </div>

        <div className="max-w-md mx-auto">
          <div className="bg-card border border-card-border rounded-2xl overflow-hidden shadow-2xl shadow-black/50">
            <div className="bg-background/50 px-4 py-3 border-b border-card-border flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-accent/20 flex items-center justify-center">
                  <Shield className="w-4 h-4 text-accent" />
                </div>
                <span className="font-semibold text-sm">DeCypher</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-card-border" />
                <div className="w-3 h-3 rounded-full bg-card-border" />
                <div className="w-3 h-3 rounded-full bg-card-border" />
              </div>
            </div>

            <div className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted">Transaction Request</span>
                <span className="text-xs text-muted font-mono">Ethereum Mainnet</span>
              </div>

              <div className="bg-background rounded-xl p-4 border border-card-border">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium">Contract Interaction</span>
                  <div className="flex items-center gap-1 text-xs text-muted">
                    <span className="font-mono">0x1f9...8d4</span>
                    <Copy className="w-3 h-3" />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                    <span className="text-sm">🦄</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Uniswap V3: Router</p>
                    <p className="text-xs text-safe">Verified Contract ✓</p>
                  </div>
                </div>
              </div>

              <div className="bg-warning/10 border border-warning/30 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-warning/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-lg">⚠️</span>
                  </div>
                  <div>
                    <p className="font-semibold text-warning text-sm mb-1">Broad Permission</p>
                    <p className="text-xs text-muted">Risk Level: Orange</p>
                  </div>
                </div>
              </div>

              <div className="bg-background rounded-xl p-4 border border-card-border space-y-3">
                <p className="text-sm font-medium">What this transaction does:</p>
                <div className="space-y-2 text-sm text-muted">
                  <p>• Swaps <span className="text-foreground font-medium">0.5 ETH</span> for <span className="text-foreground font-medium">~850 USDC</span></p>
                  <p>• Slippage tolerance: <span className="text-foreground font-medium">0.5%</span></p>
                  <p>• Deadline: <span className="text-foreground font-medium">20 minutes</span></p>
                </div>
                <div className="pt-3 border-t border-card-border">
                  <p className="text-xs text-muted">
                    💡 This swap uses multiple liquidity pools for better pricing.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-muted">
                <span>Estimated gas:</span>
                <span className="font-mono text-foreground">0.0042 ETH (~$8.50)</span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button className="px-4 py-3 bg-card border border-card-border rounded-xl text-sm font-medium hover:bg-card-border transition-colors">
                  Reject
                </button>
                <button className="px-4 py-3 bg-accent hover:bg-accent-light rounded-xl text-sm font-medium text-white transition-colors">
                  Approve
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-xs text-muted pt-2">
                <span>Learn more about this transaction</span>
                <ExternalLink className="w-3 h-3" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
