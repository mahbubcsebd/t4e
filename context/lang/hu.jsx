"use client";

import hu from "@/dictionaries/hu.json";
import { LanguageProvider } from "@/context/LanguageContext";

// One file per language, so a page ships only its own dictionary.
export default function HuProvider({ children }) {
  return <LanguageProvider lang="hu" dictionary={hu}>{children}</LanguageProvider>;
}
