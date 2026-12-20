"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import SectionCard from "@/components/layout/SectionCard";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/layout/SectionHeading";

// Same accordion as the FAQ page (components/sections/faq/FaqAccordion.jsx).
// Answers stay in the HTML (only collapsed by CSS), so search engines and the FAQ schema match.
export default function CompareFaq({ title, items }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" className="py-6 md:py-8 lg:py-12 bg-background border-b border-border">
      <SectionCard>
        <Container>
          <SectionHeading title={title} className="mb-10 md:mb-12 relative z-10" />
          <div className="space-y-4 relative z-10 max-w-4xl mx-auto">
            {items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className={`bg-card/80 backdrop-blur-sm border rounded-xl overflow-hidden transition-all duration-300 ${
                    isOpen
                      ? "border-primary/40 shadow-primary/5"
                      : "border-border/60 hover:border-primary/30 hover:shadow-md hover:shadow-primary/5"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="group w-full px-4 py-4 text-start flex items-center justify-between gap-4 font-medium text-sm sm:text-base text-foreground hover:text-primary transition-colors cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    <div className={`flex shrink-0 items-center justify-center min-w-8 h-8 rounded-full transition-colors ${isOpen ? "bg-primary text-primary-foreground" : "bg-muted text-foreground group-hover:bg-primary/20"}`}>
                      <ChevronDown className={`w-4 h-4 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} strokeWidth={3} />
                    </div>
                  </button>
                  <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <div className="overflow-hidden">
                      <div className="px-6 pb-6 pt-2 text-sm text-muted-foreground leading-relaxed">
                        <div className="pt-4 border-t border-border/50">{item.a}</div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </SectionCard>
    </section>
  );
}
