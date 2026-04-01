"use client";

export default function PrototypeBanner() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-sm border-t border-card-border py-3 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 text-center">
        <span className="text-xs sm:text-sm text-muted">
          <span className="font-semibold text-accent">📋 Prototype Notice:</span>{" "}
          This is a near-complete website mockup created for a school assignment.
        </span>
      </div>
    </div>
  );
}
