// Client dictionary provider per non-default language, used by app/[lang]/layout.js.
// Adding a language: create context/lang/{code}.jsx and add it here.
import EsProvider from "@/context/lang/es";
import FrProvider from "@/context/lang/fr";
import DeProvider from "@/context/lang/de";
import ItProvider from "@/context/lang/it";
import IdProvider from "@/context/lang/id";
import TrProvider from "@/context/lang/tr";
import ViProvider from "@/context/lang/vi";
import PtProvider from "@/context/lang/pt";
import DaProvider from "@/context/lang/da";
import SvProvider from "@/context/lang/sv";
import FiProvider from "@/context/lang/fi";
import BgProvider from "@/context/lang/bg";
import JaProvider from "@/context/lang/ja";
import KoProvider from "@/context/lang/ko";

export const LANG_PROVIDERS = { es: EsProvider, fr: FrProvider, de: DeProvider, it: ItProvider, id: IdProvider, tr: TrProvider, vi: ViProvider, pt: PtProvider, da: DaProvider, sv: SvProvider, fi: FiProvider, bg: BgProvider, ja: JaProvider, ko: KoProvider };
