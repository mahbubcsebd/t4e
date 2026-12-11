"use client";

import de from "@/dictionaries/de.json";
import { LanguageProvider } from "@/context/LanguageContext";

// One file per language, so a page ships only its own dictionary.
export default function DeProvider({ children }) {
  return <LanguageProvider lang="de" dictionary={de}>{children}</LanguageProvider>;
}
