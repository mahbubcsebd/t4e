"use client";

import bg from "@/dictionaries/bg.json";
import { LanguageProvider } from "@/context/LanguageContext";

// One file per language, so a page ships only its own dictionary.
export default function BgProvider({ children }) {
  return <LanguageProvider lang="bg" dictionary={bg}>{children}</LanguageProvider>;
}
