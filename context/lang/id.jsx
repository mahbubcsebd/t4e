"use client";

import id from "@/dictionaries/id.json";
import { LanguageProvider } from "@/context/LanguageContext";

// One file per language, so a page ships only its own dictionary.
export default function IdProvider({ children }) {
  return <LanguageProvider lang="id" dictionary={id}>{children}</LanguageProvider>;
}
