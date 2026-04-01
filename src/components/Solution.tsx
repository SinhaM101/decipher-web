"use client";

import { ArrowRight } from "lucide-react";

export default function Solution() {
  return (
    <section id="solution" className="py-24 sm:py-32 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            From cryptic to <span className="gradient-text">crystal clear</span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            DeCypher transforms unreadable transaction data into plain English explanations you can trust.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-6 items-stretch">
            <div className="bg-card border border-card-border rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-2 h-2 rounded-full bg-danger" />
                <span className="text-sm font-medium text-danger">Before DeCypher</span>
              </div>
              <div className="bg-background rounded-xl p-4 sm:p-6 border border-card-border font-mono text-sm overflow-x-auto">
                <p className="text-muted mb-2">// Transaction calldata</p>
                <p className="text-accent-light break-all">
                  Function: approve(address,uint256)
                </p>
                <p className="text-muted mt-4 mb-2">// Parameters</p>
                <p className="text-foreground/80 break-all">
                  spender: 0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D
                </p>
                <p className="text-danger break-all mt-2">
                  amount: 115792089237316195423570985008687907853269984665640564039457584007913129639935
                </p>
                <p className="text-muted/50 mt-4 text-xs">
                  // What does this mean? Is this safe?
                </p>
              </div>
            </div>

            <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center shadow-lg shadow-accent/30">
                <ArrowRight className="w-6 h-6 text-white" />
              </div>
            </div>

            <div className="bg-card border border-safe/30 rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-2 h-2 rounded-full bg-safe" />
                <span className="text-sm font-medium text-safe">With DeCypher</span>
              </div>
              <div className="bg-background rounded-xl p-4 sm:p-6 border border-card-border">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-warning/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-warning text-lg">⚠️</span>
                  </div>
                  <div>
                    <p className="font-semibold text-warning mb-1">Broad Permission Request</p>
                    <p className="text-muted text-sm">Risk Level: Orange</p>
                  </div>
                </div>
                <div className="space-y-4 text-sm sm:text-base">
                  <p className="text-foreground">
                    <span className="font-semibold">Action:</span> You are granting <span className="text-warning font-semibold">unlimited</span> token spending permission.
                  </p>
                  <p className="text-foreground">
                    <span className="font-semibold">To:</span> Uniswap V2 Router (Verified ✓)
                  </p>
                  <p className="text-foreground">
                    <span className="font-semibold">Token:</span> USDC on Ethereum Mainnet
                  </p>
                  <div className="pt-4 border-t border-card-border">
                    <p className="text-muted text-sm">
                      💡 <span className="font-medium">Recommendation:</span> Consider setting a specific amount instead of unlimited approval.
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
