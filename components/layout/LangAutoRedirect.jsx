import { DEFAULT_LANG, ENABLED_LANGS } from "@/lib/i18n/config";
import { COUNTRY_LANGS } from "@/lib/i18n/countryLangs";

// First-visit language detection for the English home page only ("/").
// Order: saved choice -> country from IP (cached 24h) -> time zone region -> English.
// Browser language is intentionally ignored: the site is English unless the location says otherwise.
// Static export has no server, so this runs as an inline script before the page paints.
// Never redirects bots, deep links, or visitors who already chose a language
// (LanguageContext saves the choice under the same key, including English).

const STORAGE_KEY = "think4ever_lang";
const GEO_KEY = "think4ever_geo";
const GEO_URL = "https://api.country.is/";
const GEO_TTL_MS = 24 * 60 * 60 * 1000;
const GEO_TIMEOUT_MS = 1500;

// IANA time zone -> site language. Used only when the country lookup fails.
const TIMEZONE_LANGS = {
  "Asia/Kolkata": "hi",
  "Asia/Calcutta": "hi",
  "Europe/Budapest": "hu",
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

function buildScript() {
  const config = JSON.stringify({
    key: STORAGE_KEY,
    geoKey: GEO_KEY,
    url: GEO_URL,
    ttl: GEO_TTL_MS,
    timeout: GEO_TIMEOUT_MS,
    def: DEFAULT_LANG,
    langs: ENABLED_LANGS.filter((code) => code !== DEFAULT_LANG),
    countries: COUNTRY_LANGS,
    zones: TIMEZONE_LANGS,
  });
  return `(function(c){try{
if(location.pathname!=="/"||/bot|crawl|spider|lighthouse/i.test(navigator.userAgent))return;
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
if(get(c.key))return;
function go(l){if(l&&c.langs.indexOf(l)>-1&&location.pathname==="/"&&!get(c.key))location.replace("/"+l+"/"+location.search+location.hash)}
function byZone(){var tz="";try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){}go(c.zones[tz])}
var cached=null;try{cached=JSON.parse(get(c.geoKey))}catch(e){}
if(cached&&cached.c&&Date.now()-cached.t<c.ttl){go(c.countries[cached.c]);return}
if(!window.fetch||!window.AbortController){byZone();return}
var ctl=new AbortController(),timer=setTimeout(function(){ctl.abort()},c.timeout);
fetch(c.url,{signal:ctl.signal}).then(function(r){return r.ok?r.json():Promise.reject()}).then(function(d){
clearTimeout(timer);var cc=d&&typeof d.country==="string"?d.country.toUpperCase():"";
if(!/^[A-Z]{2}$/.test(cc)){byZone();return}
try{localStorage.setItem(c.geoKey,JSON.stringify({c:cc,t:Date.now()}))}catch(e){}
go(c.countries[cc])}).catch(function(){clearTimeout(timer);byZone()});
}catch(e){}})(${config});`;
}

export default function LangAutoRedirect() {
  return <script dangerouslySetInnerHTML={{ __html: buildScript() }} />;
}
