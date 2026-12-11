"use client";

import pt from "@/dictionaries/pt.json";
import { LanguageProvider } from "@/context/LanguageContext";

// One file per language, so a page ships only its own dictionary.
export default function PtProvider({ children }) {
  return <LanguageProvider lang="pt" dictionary={pt}>{children}</LanguageProvider>;
}
