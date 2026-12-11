"use client";

import vi from "@/dictionaries/vi.json";
import { LanguageProvider } from "@/context/LanguageContext";

// One file per language, so a page ships only its own dictionary.
export default function ViProvider({ children }) {
  return <LanguageProvider lang="vi" dictionary={vi}>{children}</LanguageProvider>;
}
