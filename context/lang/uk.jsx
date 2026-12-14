"use client";

import uk from "@/dictionaries/uk.json";
import { LanguageProvider } from "@/context/LanguageContext";

// One file per language, so a page ships only its own dictionary.
export default function UkProvider({ children }) {
  return <LanguageProvider lang="uk" dictionary={uk}>{children}</LanguageProvider>;
}
