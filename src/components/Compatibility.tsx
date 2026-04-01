"use client";

export default function Compatibility() {
  return (
    <section className="py-12 border-y border-card-border bg-card/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-muted">
          Compatible with{" "}
          <span className="text-foreground font-medium">MetaMask</span>,{" "}
          <span className="text-foreground font-medium">EVM chains</span>, and{" "}
          <span className="text-foreground font-medium">major DeFi platforms</span>
        </p>
      </div>
    </section>
  );
}
