"use client";

import el from "@/dictionaries/el.json";
import { LanguageProvider } from "@/context/LanguageContext";

// One file per language, so a page ships only its own dictionary.
export default function ElProvider({ children }) {
  return <LanguageProvider lang="el" dictionary={el}>{children}</LanguageProvider>;
}
