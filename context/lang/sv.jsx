"use client";

import sv from "@/dictionaries/sv.json";
import { LanguageProvider } from "@/context/LanguageContext";

// One file per language, so a page ships only its own dictionary.
export default function SvProvider({ children }) {
  return <LanguageProvider lang="sv" dictionary={sv}>{children}</LanguageProvider>;
}
