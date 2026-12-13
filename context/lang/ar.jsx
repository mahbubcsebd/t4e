"use client";

import ar from "@/dictionaries/ar.json";
import { LanguageProvider } from "@/context/LanguageContext";

// One file per language, so a page ships only its own dictionary.
export default function ArProvider({ children }) {
  return <LanguageProvider lang="ar" dictionary={ar}>{children}</LanguageProvider>;
}
