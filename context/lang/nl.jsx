"use client";

import nl from "@/dictionaries/nl.json";
import { LanguageProvider } from "@/context/LanguageContext";

// One file per language, so a page ships only its own dictionary.
export default function NlProvider({ children }) {
  return <LanguageProvider lang="nl" dictionary={nl}>{children}</LanguageProvider>;
}
