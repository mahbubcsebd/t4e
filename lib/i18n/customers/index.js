// Server-side only: imports every language. Client components get their copy as props.
// Adding a language: add its file and map entry here.
import en from "./en";
import es from "./es";
import fr from "./fr";
import de from "./de";
import { resolveLang } from "@/lib/i18n/config";

const CUSTOMERS_COPY = { en, es, fr, de };

// Languages without customers copy yet fall back to English.
export const getCustomersCopy = (lang) => CUSTOMERS_COPY[resolveLang(lang)] || CUSTOMERS_COPY.en;
