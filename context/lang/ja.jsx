"use client";

import ja from "@/dictionaries/ja.json";
import { LanguageProvider } from "@/context/LanguageContext";

// One file per language, so a page ships only its own dictionary.
export default function JaProvider({ children }) {
  return <LanguageProvider lang="ja" dictionary={ja}>{children}</LanguageProvider>;
}
