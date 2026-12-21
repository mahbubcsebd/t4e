// Lovable / Emergent campaign links to the free production readiness report
// (go.think4ever.com/ready). Format set by Sunil, 21 Dec 2026: `from` tells the
// campaign page the audience, utm_content tells the home placements apart.
// Names stay plain text everywhere: no logos, no partnership wording.

const READY_URL = "https://go.think4ever.com/ready";

export const READY_PLATFORMS = ["lovable", "emergent"];

// placement: "home-banner" (news ticker) | "home-cta" (pills under the hero box)
export function readyCampaignUrl(platform, placement, lang = "en") {
  if (!READY_PLATFORMS.includes(platform)) return null;
  const params = new URLSearchParams({
    from: platform,
    utm_source: "think4ever_web",
    utm_medium: "referral",
    utm_campaign: `from-${platform}`,
    utm_content: `${placement}-${lang}`,
  });
  return `${READY_URL}?${params}`;
}
