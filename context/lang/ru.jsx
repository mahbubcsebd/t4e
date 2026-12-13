"use client";

import ru from "@/dictionaries/ru.json";
import { LanguageProvider } from "@/context/LanguageContext";

// One file per language, so a page ships only its own dictionary.
export default function RuProvider({ children }) {
  return <LanguageProvider lang="ru" dictionary={ru}>{children}</LanguageProvider>;
}
