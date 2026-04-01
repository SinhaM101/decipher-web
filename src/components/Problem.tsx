"use client";

import { EyeOff, Code2, AlertTriangle } from "lucide-react";

const problems = [
  {
    icon: EyeOff,
    title: "Blind Signing",
    description: "Most users sign transactions without understanding what they're approving.",
  },
  {
    icon: Code2,
    title: "Confusing Code",
    description: "Smart contract calldata is unreadable hex that hides critical details.",
  },
  {
    icon: AlertTriangle,
    title: "Financial Risk",
    description: "One wrong signature can drain your entire wallet in seconds.",
  },
];

export default function Problem() {
  return (
    <section id="problem" className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            The problem with Web3 today
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Every day, users lose millions to malicious transactions they didn&apos;t understand.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {problems.map((problem, index) => (
            <div
              key={problem.title}
              className="group relative bg-card border border-card-border rounded-2xl p-8 hover:border-danger/50 transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-xl bg-danger/10 flex items-center justify-center mb-6 group-hover:bg-danger/20 transition-colors">
                <problem.icon className="w-7 h-7 text-danger" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{problem.title}</h3>
              <p className="text-muted">{problem.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
