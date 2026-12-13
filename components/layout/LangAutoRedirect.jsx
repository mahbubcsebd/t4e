import { DEFAULT_LANG, ENABLED_LANGS } from "@/lib/i18n/config";

// First-visit language detection for the English home page only ("/").
// Order: saved choice -> browser language (first non-English match) -> time zone region.
// Static export has no server, so this runs as an inline script before the page paints.
// Never redirects bots, deep links, or visitors who already chose a language
// (LanguageContext saves the choice under the same key, including English).

const STORAGE_KEY = "think4ever_lang";

// IANA time zone -> site language. Used only when the browser language is English or unknown.
const TIMEZONE_LANGS = {
  "Asia/Dhaka": "bn",
  "Asia/Riyadh": "ar",
  "Asia/Dubai": "ar",
  "Asia/Muscat": "ar",
  "Asia/Kuwait": "ar",
  "Asia/Qatar": "ar",
  "Asia/Bahrain": "ar",
  "Asia/Baghdad": "ar",
  "Asia/Amman": "ar",
  "Asia/Beirut": "ar",
  "Asia/Damascus": "ar",
  "Asia/Aden": "ar",
  "Africa/Cairo": "ar",
  "Africa/Tripoli": "ar",
  "Africa/Tunis": "ar",
  "Africa/Algiers": "ar",
  "Africa/Casablanca": "ar",
  "Africa/Khartoum": "ar",
};

// Browser language subtags that map onto a different site code.
const BROWSER_ALIASES = { nb: "da", nn: "da" };

function buildScript() {
  const config = JSON.stringify({
    key: STORAGE_KEY,
    def: DEFAULT_LANG,
    langs: ENABLED_LANGS.filter((code) => code !== DEFAULT_LANG),
    zones: TIMEZONE_LANGS,
    aliases: BROWSER_ALIASES,
  });
  return `(function(c){try{
if(location.pathname!=="/"||/bot|crawl|spider|lighthouse/i.test(navigator.userAgent))return;
var saved=null;try{saved=localStorage.getItem(c.key)}catch(e){}
if(saved)return;
var pick=null,list=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||""];
for(var i=0;i<list.length&&!pick;i++){
var base=String(list[i]).toLowerCase().split("-")[0];
if(base===c.def)break;
base=c.aliases[base]||base;
if(c.langs.indexOf(base)>-1)pick=base;
}
if(!pick){var tz="";try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){}
var z=c.zones[tz];if(z&&c.langs.indexOf(z)>-1)pick=z;}
if(pick)location.replace("/"+pick+"/"+location.search+location.hash);
}catch(e){}})(${config});`;
}

export default function LangAutoRedirect() {
  return <script dangerouslySetInnerHTML={{ __html: buildScript() }} />;
}
