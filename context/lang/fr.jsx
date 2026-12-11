"use client";

import fr from "@/dictionaries/fr.json";
import { LanguageProvider } from "@/context/LanguageContext";

// One file per language, so a page ships only its own dictionary.
export default function FrProvider({ children }) {
  return <LanguageProvider lang="fr" dictionary={fr}>{children}</LanguageProvider>;
}
