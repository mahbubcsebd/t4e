"use client";

import zh from "@/dictionaries/zh.json";
import { LanguageProvider } from "@/context/LanguageContext";

// One file per language, so a page ships only its own dictionary.
export default function ZhProvider({ children }) {
  return <LanguageProvider lang="zh" dictionary={zh}>{children}</LanguageProvider>;
}
