"use client";

import fil from "@/dictionaries/fil.json";
import { LanguageProvider } from "@/context/LanguageContext";

// One file per language, so a page ships only its own dictionary.
export default function FilProvider({ children }) {
  return <LanguageProvider lang="fil" dictionary={fil}>{children}</LanguageProvider>;
}
