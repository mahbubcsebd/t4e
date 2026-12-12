"use client";

import ko from "@/dictionaries/ko.json";
import { LanguageProvider } from "@/context/LanguageContext";

// One file per language, so a page ships only its own dictionary.
export default function KoProvider({ children }) {
  return <LanguageProvider lang="ko" dictionary={ko}>{children}</LanguageProvider>;
}
