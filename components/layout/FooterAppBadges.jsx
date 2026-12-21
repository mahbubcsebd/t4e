import { AppleIcon, GooglePlayIcon, MicrosoftStoreIcon } from "@/components/sections/apps/StoreButtons";

// Compact store badges for the narrow footer brand column (they wrap).
// The large StoreButtons stay on the Apps page.
const STORES = [
  {
    key: "microsoft",
    href: "https://apps.microsoft.com/detail/9nj1lbpvwn49?hl=en-US&gl=US&ocid=pdpshare",
    Icon: MicrosoftStoreIcon,
    smallKey: "appsPage.hero.getOnStore",
    nameKey: "appsPage.hero.microsoftStore",
  },
  {
    key: "google",
    href: "https://play.google.com/store/apps/details?id=com.think4ever.t4e",
    Icon: GooglePlayIcon,
    smallKey: "appsPage.hero.getOnPlay",
    nameKey: "appsPage.hero.googlePlay",
  },
  {
    key: "apple",
    href: "https://apps.apple.com/us/app/think4ever/id6817708158",
    Icon: AppleIcon,
    smallKey: "appsPage.hero.getOnAppStore",
    nameKey: "appsPage.hero.appStore",
  },
];

export default function FooterAppBadges({ t }) {
  return (
    <ul className="flex list-none flex-wrap gap-2 p-0">
      {STORES.map(({ key, href, Icon, smallKey, nameKey }) => (
        <li key={key}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-[#093CAD] pe-3.5 ps-3 text-white transition-colors hover:bg-[#0B4BD6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
          >
            <Icon className="h-5 w-5 shrink-0" />
            <span className="text-start leading-tight">
              <small className="block text-[9px] font-medium uppercase tracking-wide text-white/70">{t(smallKey)}</small>
              <b className="block whitespace-nowrap text-[13px] font-bold">{t(nameKey)}</b>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
