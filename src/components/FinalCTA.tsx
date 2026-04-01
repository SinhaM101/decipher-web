"use client";

import { ArrowRight, Shield } from "lucide-react";

export default function FinalCTA() {
  return (
    <section id="install" className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden bg-card border border-card-border rounded-3xl p-8 sm:p-12 lg:p-16">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center mx-auto mb-8 animate-pulse-glow">
              <Shield className="w-8 h-8 text-accent" />
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Stop signing what you
              <br />
              <span className="gradient-text">don&apos;t understand</span>
            </h2>
            
            <p className="text-muted text-lg sm:text-xl mb-10 max-w-2xl mx-auto">
              Join thousands of users who now understand every transaction before they sign. 
              Install DeCypher and take control of your Web3 security.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#"
                className="group flex items-center gap-2 px-8 py-4 bg-accent hover:bg-accent-light text-white font-medium rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-accent/25"
              >
                Install DeCypher
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#"
                className="text-muted hover:text-foreground transition-colors text-sm"
              >
                Available for Chrome, Firefox, and Brave
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
