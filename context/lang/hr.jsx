"use client";

import hr from "@/dictionaries/hr.json";
import { LanguageProvider } from "@/context/LanguageContext";

// One file per language, so a page ships only its own dictionary.
export default function HrProvider({ children }) {
  return <LanguageProvider lang="hr" dictionary={hr}>{children}</LanguageProvider>;
}
