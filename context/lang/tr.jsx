"use client";

import tr from "@/dictionaries/tr.json";
import { LanguageProvider } from "@/context/LanguageContext";

// One file per language, so a page ships only its own dictionary.
export default function TrProvider({ children }) {
  return <LanguageProvider lang="tr" dictionary={tr}>{children}</LanguageProvider>;
}
