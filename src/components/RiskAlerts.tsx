"use client";

import { Check, AlertTriangle, ShieldAlert, Skull } from "lucide-react";

const riskLevels = [
  {
    level: "Safe",
    color: "safe",
    icon: Check,
    bgColor: "bg-safe/10",
    borderColor: "border-safe/30",
    textColor: "text-safe",
    example: "Standard token transfer to a known address",
    description: "Transaction follows expected patterns with no unusual permissions.",
  },
  {
    level: "Expected",
    color: "caution",
    icon: AlertTriangle,
    bgColor: "bg-caution/10",
    borderColor: "border-caution/30",
    textColor: "text-caution",
    example: "Swap on verified DEX with reasonable slippage",
    description: "Some complexity detected, but within normal DeFi operations.",
  },
  {
    level: "Broad",
    color: "warning",
    icon: ShieldAlert,
    bgColor: "bg-warning/10",
    borderColor: "border-warning/30",
    textColor: "text-warning",
    example: "Unlimited token approval to a protocol",
    description: "Wide permissions requested. Review carefully before signing.",
  },
  {
    level: "Critical",
    color: "danger",
    icon: Skull,
    bgColor: "bg-danger/10",
    borderColor: "border-danger/30",
    textColor: "text-danger",
    example: "setApprovalForAll to unverified contract",
    description: "High-risk pattern detected. Potential exploit or scam signature.",
  },
];

export default function RiskAlerts() {
  return (
    <section className="py-24 sm:py-32 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Color-coded risk alerts
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Instantly understand the risk level of any transaction with our intuitive classification system.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {riskLevels.map((risk) => (
            <div
              key={risk.level}
              className={`bg-card border ${risk.borderColor} rounded-2xl p-6 hover:scale-[1.02] transition-transform duration-300`}
            >
              <div className={`w-12 h-12 rounded-xl ${risk.bgColor} flex items-center justify-center mb-4`}>
                <risk.icon className={`w-6 h-6 ${risk.textColor}`} />
              </div>
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-3 h-3 rounded-full bg-${risk.color}`} style={{ backgroundColor: `var(--${risk.color})` }} />
                <h3 className={`text-lg font-semibold ${risk.textColor}`}>{risk.level}</h3>
              </div>
              <p className="text-muted text-sm mb-4">{risk.description}</p>
              <div className="pt-4 border-t border-card-border">
                <p className="text-xs text-muted mb-1">Example:</p>
                <p className="text-sm text-foreground/80">{risk.example}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
