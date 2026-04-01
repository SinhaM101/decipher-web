"use client";

import { Check } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Essential protection for everyday users",
    features: [
      "Basic transaction explanations",
      "Risk level classification",
      "Common contract detection",
      "Local AI processing",
      "Unlimited transactions",
    ],
    cta: "Get Started",
    featured: false,
  },
  {
    name: "Pro",
    price: "$9",
    period: "/month",
    description: "Advanced insights for serious traders",
    features: [
      "Everything in Free",
      "Deep contract analysis",
      "Multi-step transaction breakdown",
      "Historical pattern matching",
      "Custom risk thresholds",
      "Priority model updates",
      "Advanced DeFi protocol support",
    ],
    cta: "Start Pro Trial",
    featured: true,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 sm:py-32 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Start free and upgrade when you need more power. No hidden fees, no surprises.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-card rounded-2xl p-8 ${
                plan.featured
                  ? "border-2 border-accent shadow-lg shadow-accent/10"
                  : "border border-card-border"
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 bg-accent text-white text-sm font-medium rounded-full">
                    Most Popular
                  </span>
                </div>
              )}
              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted">{plan.period}</span>
                </div>
                <p className="text-muted text-sm mt-2">{plan.description}</p>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      plan.featured ? "bg-accent/20" : "bg-safe/20"
                    }`}>
                      <Check className={`w-3 h-3 ${plan.featured ? "text-accent" : "text-safe"}`} />
                    </div>
                    <span className="text-sm text-muted">{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 rounded-xl font-medium transition-colors ${
                  plan.featured
                    ? "bg-accent hover:bg-accent-light text-white"
                    : "bg-card border border-card-border hover:bg-card-border text-foreground"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
