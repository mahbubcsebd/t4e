"use client";

import es from "@/dictionaries/es.json";
import { LanguageProvider } from "@/context/LanguageContext";

// One file per language, so a page ships only its own dictionary.
export default function EsProvider({ children }) {
  return <LanguageProvider lang="es" dictionary={es}>{children}</LanguageProvider>;
}
