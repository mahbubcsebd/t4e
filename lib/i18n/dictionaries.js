// Server-side dictionaries (metadata, JSON-LD). Never import from a client
// component: it would ship every language to the browser.
// Adding a language: add its import and map entry here.
import en from "@/dictionaries/en.json";
import es from "@/dictionaries/es.json";
import fr from "@/dictionaries/fr.json";
import de from "@/dictionaries/de.json";
import it from "@/dictionaries/it.json";
import id from "@/dictionaries/id.json";
import tr from "@/dictionaries/tr.json";
import vi from "@/dictionaries/vi.json";
import pt from "@/dictionaries/pt.json";
import da from "@/dictionaries/da.json";
import sv from "@/dictionaries/sv.json";
import fi from "@/dictionaries/fi.json";
import bg from "@/dictionaries/bg.json";
import ru from "@/dictionaries/ru.json";
import uk from "@/dictionaries/uk.json";
import ro from "@/dictionaries/ro.json";
import hu from "@/dictionaries/hu.json";
import ms from "@/dictionaries/ms.json";
import fil from "@/dictionaries/fil.json";
import hy from "@/dictionaries/hy.json";
import hr from "@/dictionaries/hr.json";
import el from "@/dictionaries/el.json";
import bn from "@/dictionaries/bn.json";
import ja from "@/dictionaries/ja.json";
import zh from "@/dictionaries/zh.json";
import ko from "@/dictionaries/ko.json";
import ar from "@/dictionaries/ar.json";
import nl from "@/dictionaries/nl.json";
import hi from "@/dictionaries/hi.json";
import { DEFAULT_LANG } from "@/lib/i18n/config";

const DICTIONARIES = { en, es, fr, de, it, id, tr, vi, pt, da, sv, fi, bg, ru, hr, el, ja, zh, ko, ar, bn, nl, uk, ro, hi, hu, ms, fil, hy };

export const getDictionary = (lang) => DICTIONARIES[lang] || DICTIONARIES[DEFAULT_LANG];
