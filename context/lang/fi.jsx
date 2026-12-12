"use client";

import fi from "@/dictionaries/fi.json";
import { LanguageProvider } from "@/context/LanguageContext";

// One file per language, so a page ships only its own dictionary.
export default function FiProvider({ children }) {
  return <LanguageProvider lang="fi" dictionary={fi}>{children}</LanguageProvider>;
}
