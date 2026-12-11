// Client dictionary provider per non-default language, used by app/[lang]/layout.js.
// Adding a language: create context/lang/{code}.jsx and add it here.
import EsProvider from "@/context/lang/es";
import FrProvider from "@/context/lang/fr";
import DeProvider from "@/context/lang/de";

export const LANG_PROVIDERS = { es: EsProvider, fr: FrProvider, de: DeProvider };
