"use client";

import { Cpu, WifiOff, EyeOff, Fingerprint } from "lucide-react";

const features = [
  {
    icon: Cpu,
    title: "Runs Locally",
    description: "All transaction decoding happens on your device.",
  },
  {
    icon: WifiOff,
    title: "No Data Sharing",
    description: "Wallet addresses and activity are never transmitted.",
  },
  {
    icon: EyeOff,
    title: "No Tracking",
    description: "No analytics, no history stored, no surveillance.",
  },
  {
    icon: Fingerprint,
    title: "Aligned with Web3 Principles",
    description: "Full user control and transparency at every step.",
  },
];

export default function BuiltForPrivacy() {
  return (
    <section className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Built for Privacy and Security
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Your data stays yours. Always.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex items-start gap-4 p-5 bg-card border border-card-border rounded-xl hover:border-safe/30 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-safe/10 flex items-center justify-center flex-shrink-0">
                <feature.icon className="w-5 h-5 text-safe" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">{feature.title}</h3>
                <p className="text-muted text-sm">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
