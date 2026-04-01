"use client";

import { TrendingDown, EyeOff, KeyRound, ShieldCheck } from "lucide-react";

const reasons = [
  {
    icon: TrendingDown,
    title: "Billions Lost to Exploits",
    description: "Users unknowingly sign malicious contracts, leading to major financial losses.",
  },
  {
    icon: EyeOff,
    title: "Blind Signing is Standard",
    description: "Wallets display unreadable transaction data, leaving users exposed.",
  },
  {
    icon: KeyRound,
    title: "Permissions are Dangerous",
    description: "Unlimited token approvals can silently give full access to your assets.",
  },
  {
    icon: ShieldCheck,
    title: "Clarity Prevents Loss",
    description: "Understanding transactions before signing is the most effective defense.",
  },
];

export default function WhyThisMatters() {
  return (
    <section className="py-24 sm:py-32 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Why This Matters
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            The risks of blind signing are real and growing every day.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="group bg-card border border-card-border rounded-2xl p-6 hover:border-accent/30 hover:-translate-y-1 hover:shadow-lg hover:shadow-accent/5 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <reason.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-semibold mb-2">{reason.title}</h3>
              <p className="text-muted text-sm">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
