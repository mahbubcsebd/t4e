"use client";

import hi from "@/dictionaries/hi.json";
import { LanguageProvider } from "@/context/LanguageContext";

// One file per language, so a page ships only its own dictionary.
export default function HiProvider({ children }) {
  return <LanguageProvider lang="hi" dictionary={hi}>{children}</LanguageProvider>;
}
