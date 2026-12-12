"use client";

import da from "@/dictionaries/da.json";
import { LanguageProvider } from "@/context/LanguageContext";

// One file per language, so a page ships only its own dictionary.
export default function DaProvider({ children }) {
  return <LanguageProvider lang="da" dictionary={da}>{children}</LanguageProvider>;
}
