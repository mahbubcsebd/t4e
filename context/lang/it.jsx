"use client";

import it from "@/dictionaries/it.json";
import { LanguageProvider } from "@/context/LanguageContext";

// One file per language, so a page ships only its own dictionary.
export default function ItProvider({ children }) {
  return <LanguageProvider lang="it" dictionary={it}>{children}</LanguageProvider>;
}
