"use client";

import hy from "@/dictionaries/hy.json";
import { LanguageProvider } from "@/context/LanguageContext";

// One file per language, so a page ships only its own dictionary.
export default function HyProvider({ children }) {
  return <LanguageProvider lang="hy" dictionary={hy}>{children}</LanguageProvider>;
}
