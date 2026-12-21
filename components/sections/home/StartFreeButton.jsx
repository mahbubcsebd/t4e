"use client";

import { ArrowRight } from "lucide-react";
import { useAuthModal } from "@/context/AuthModalContext";
import { focusHeroIdea } from "@/lib/heroFocus";

// Scrolls to the hero box; opens sign-up if the box is missing.
export default function StartFreeButton({ label, className = "" }) {
  const { openAuthModal } = useAuthModal();

  return (
    <button
      type="button"
      onClick={() => {
        if (!focusHeroIdea()) openAuthModal("signup");
      }}
      className={`inline-flex h-[52px] cursor-pointer items-center justify-center gap-2 rounded-full px-7 text-base font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${className}`}
    >
      {label}
      <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={2.6} aria-hidden="true" />
    </button>
  );
}
