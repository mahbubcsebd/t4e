"use client";

import bn from "@/dictionaries/bn.json";
import { LanguageProvider } from "@/context/LanguageContext";

// One file per language, so a page ships only its own dictionary.
export default function BnProvider({ children }) {
  return <LanguageProvider lang="bn" dictionary={bn}>{children}</LanguageProvider>;
}
