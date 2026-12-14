"use client";

import ro from "@/dictionaries/ro.json";
import { LanguageProvider } from "@/context/LanguageContext";

// One file per language, so a page ships only its own dictionary.
export default function RoProvider({ children }) {
  return <LanguageProvider lang="ro" dictionary={ro}>{children}</LanguageProvider>;
}
