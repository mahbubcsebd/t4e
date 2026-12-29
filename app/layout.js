import "./fonts.css";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { AuthModalProvider } from "@/context/AuthModalContext";
import { ThemeProvider } from "@/components/theme-provider";
import Script from "next/script";
import { NEWS_TICKER_STORAGE_KEY } from "@/lib/newsTicker";
import ChunkErrorHandler from "@/components/chunk-error-handler";
import { NON_DEFAULT_LANGS, ENABLED_LOCALES } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import ConsentBanner from "@/components/layout/ConsentBanner";



export const metadata = {
  // Fixed on purpose: preview deploys must never leak their address into canonicals.
  metadataBase: new URL("https://think4ever.com"),
  title: "Think4Ever: Spec-Driven AI Development, Living Codebase Maps",
  description: "Turn an idea or existing code into a living blueprint your AI coding agents follow. Works with Claude Code, Codex and Cursor. Start free.",
  icons: {
    icon: "/images/favicon.ico",
  },
  openGraph: {
    title: "Think4Ever: Spec-Driven AI Development, Living Codebase Maps",
    description: "Turn an idea or existing code into a living blueprint your AI coding agents follow. Works with Claude Code, Codex and Cursor. Start free.",
    type: "website",
    url: "https://think4ever.com",
    siteName: "Think4Ever",
    images: [
      {
        url: "https://think4ever.com/images/opengraph-image.jpg",
        width: 1080,
        height: 1081,
        alt: "Think4Ever",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Think4Ever: Spec-Driven AI Development, Living Codebase Maps",
    description: "Turn an idea or existing code into a living blueprint your AI coding agents follow. Works with Claude Code, Codex and Cursor. Start free.",
    images: ["https://think4ever.com/images/opengraph-image.jpg"],
  },
};

// Built from lib/i18n/config.js, e.g. /^\/(es)(\/|$)/ today.
const RTL_LANGS = ENABLED_LOCALES.filter((l) => l.dir === "rtl").map((l) => l.code);
const LANG_SCRIPT = String.raw`var m=location.pathname.match(/^\/(${NON_DEFAULT_LANGS.join("|")})(\/|$)/);if(m){document.documentElement.lang=m[1];if(${JSON.stringify(RTL_LANGS)}.indexOf(m[1])>-1)document.documentElement.dir="rtl";}`;

// Banner copy for every enabled language; the browser picks one from the URL.
const CONSENT_TEXTS = Object.fromEntries(
  ENABLED_LOCALES.map(({ code }) => [code, getDictionary(code).cookieConsent]),
);

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className="h-full antialiased scroll-smooth" suppressHydrationWarning>
      <head>
        <meta name="google" content="notranslate" />
        {/* Static export has one root <html>; set lang/dir for other languages before paint. */}
        <script dangerouslySetInnerHTML={{ __html: LANG_SCRIPT }} />
        {/* A dismissed news bar is hidden before first paint, so it never flashes back in. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem(${JSON.stringify(NEWS_TICKER_STORAGE_KEY)}))document.documentElement.classList.add("news-dismissed")}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground transition-colors duration-300">
        {/* Analytics (t4e-analytics.js, same file as the portal) loads only after the visitor accepts: see ConsentBanner and lib/consent.js. Bump ?v in lib/consent.js when it changes. */}
        <ConsentBanner texts={CONSENT_TEXTS} />
        {/* LiveAgent chat button (button 43). Its track.js also runs visitor tracking and chat invitations, so no separate Invitations snippet is needed. Vendor snippet, loaded after the page so it doesn't slow first paint. */}
        <Script id="liveagent-chat" strategy="lazyOnload">
          {`(function(d, src, c) { var t=d.scripts[d.scripts.length - 1],s=d.createElement('script');s.id='la_x2s6df8d';s.defer=true;s.src=src;s.onload=s.onreadystatechange=function(){var rs=this.readyState;if(rs&&(rs!='complete')&&(rs!='loaded')){return;}c(this);};t.parentElement.insertBefore(s,t.nextSibling);})(document,
'https://think4everinc.ladesk.com/scripts/track.js',
function(e){ LiveAgent.createButton('tww4jn6g', e); });`}
        </Script>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          forcedTheme="light"
          disableTransitionOnChange
        >
          <ChunkErrorHandler />
          <LanguageProvider>
            <AuthModalProvider>
              {children}
            </AuthModalProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
