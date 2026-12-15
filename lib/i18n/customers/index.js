// Server-side only: imports every language. Client components get their copy as props.
// Adding a language: add its file and map entry here.
import en from "./en";
import es from "./es";
import fr from "./fr";
import de from "./de";
import it from "./it";
import id from "./id";
import tr from "./tr";
import vi from "./vi";
import pt from "./pt";
import da from "./da";
import sv from "./sv";
import fi from "./fi";
import bg from "./bg";
import ru from "./ru";
import uk from "./uk";
import ro from "./ro";
import hu from "./hu";
import ms from "./ms";
import fil from "./fil";
import hy from "./hy";
import hr from "./hr";
import el from "./el";
import bn from "./bn";
import ja from "./ja";
import zh from "./zh";
import ko from "./ko";
import ar from "./ar";
import nl from "./nl";
import hi from "./hi";
import { resolveLang } from "@/lib/i18n/config";

const CUSTOMERS_COPY = { en, es, fr, de, it, id, tr, vi, pt, da, sv, fi, bg, ru, hr, el, ja, zh, ko, ar, bn, nl, uk, ro, hi, hu, ms, fil, hy };

// Languages without customers copy yet fall back to English.
export const getCustomersCopy = (lang) => CUSTOMERS_COPY[resolveLang(lang)] || CUSTOMERS_COPY.en;
