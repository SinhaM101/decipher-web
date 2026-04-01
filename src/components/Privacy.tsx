"use client";

import { Cpu, WifiOff, Eye, Database } from "lucide-react";

const privacyFeatures = [
  {
    icon: Cpu,
    title: "100% Local Processing",
    description: "All AI inference runs on your device. No cloud APIs, no external servers.",
  },
  {
    icon: WifiOff,
    title: "No Data Transmission",
    description: "Your wallet addresses, transactions, and balances never leave your browser.",
  },
  {
    icon: Eye,
    title: "Zero Tracking",
    description: "No analytics, no telemetry, no user profiling. We don't know who you are.",
  },
  {
    icon: Database,
    title: "No Storage",
    description: "Transaction data is processed in memory and immediately discarded.",
  },
];

export default function Privacy() {
  return (
    <section className="py-24 sm:py-32 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-safe/10 border border-safe/20 mb-6">
            <span className="w-2 h-2 rounded-full bg-safe" />
            <span className="text-sm text-safe font-medium">Privacy First</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Your keys, your data, your device
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            DeCypher runs a local LLM directly in your browser. Nothing is ever sent to external servers.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {privacyFeatures.map((feature) => (
            <div
              key={feature.title}
              className="bg-card border border-card-border rounded-2xl p-6 text-center hover:border-safe/30 transition-colors"
            >
              <div className="w-14 h-14 rounded-xl bg-safe/10 flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-7 h-7 text-safe" />
              </div>
              <h3 className="font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted text-sm">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 sm:p-8 bg-card border border-card-border rounded-2xl max-w-3xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-safe/20 to-accent/20 flex items-center justify-center flex-shrink-0">
              <span className="text-3xl">🔐</span>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Open Source & Auditable</h3>
              <p className="text-muted">
                DeCypher&apos;s code is fully open source. Verify our privacy claims yourself — 
                inspect every line of code that touches your transaction data.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
