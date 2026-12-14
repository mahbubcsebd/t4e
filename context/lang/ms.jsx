"use client";

import ms from "@/dictionaries/ms.json";
import { LanguageProvider } from "@/context/LanguageContext";

// One file per language, so a page ships only its own dictionary.
export default function MsProvider({ children }) {
  return <LanguageProvider lang="ms" dictionary={ms}>{children}</LanguageProvider>;
}
