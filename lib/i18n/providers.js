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
import RuProvider from "@/context/lang/ru";
import UkProvider from "@/context/lang/uk";
import RoProvider from "@/context/lang/ro";
import HuProvider from "@/context/lang/hu";
import MsProvider from "@/context/lang/ms";
import FilProvider from "@/context/lang/fil";
import HyProvider from "@/context/lang/hy";
import HrProvider from "@/context/lang/hr";
import ElProvider from "@/context/lang/el";
import BnProvider from "@/context/lang/bn";
import JaProvider from "@/context/lang/ja";
import ZhProvider from "@/context/lang/zh";
import KoProvider from "@/context/lang/ko";
import ArProvider from "@/context/lang/ar";
import NlProvider from "@/context/lang/nl";
import HiProvider from "@/context/lang/hi";

export const LANG_PROVIDERS = { es: EsProvider, fr: FrProvider, de: DeProvider, it: ItProvider, id: IdProvider, tr: TrProvider, vi: ViProvider, pt: PtProvider, da: DaProvider, sv: SvProvider, fi: FiProvider, bg: BgProvider, ru: RuProvider, hr: HrProvider, el: ElProvider, ja: JaProvider, zh: ZhProvider, ko: KoProvider, ar: ArProvider, bn: BnProvider, nl: NlProvider, uk: UkProvider, ro: RoProvider, hi: HiProvider, hu: HuProvider, ms: MsProvider, fil: FilProvider, hy: HyProvider };
