import { LOCALES } from "../../lib/i18n/config.js";

// HogQL used by ../site-stats.mjs. Same SQL works in PostHog's SQL editor
// after replacing {days} with a number.

const MARKETING_VIEWS = `event = '$pageview'
    AND properties.$host IN ('think4ever.com', 'www.think4ever.com')
    AND timestamp > now() - INTERVAL {days} DAY`;

// Every site language (planned ones too) plus retired nl, so old traffic still groups.
const LANG_PREFIXES = [...LOCALES.map((l) => l.code), "nl"].join("|");

// First path segment after any language prefix: /es/price/ -> price.
const SECTION = `splitByChar('/', replaceRegexpOne(properties.$pathname, '^/(${LANG_PREFIXES})(/|$)', '/'))[2]`;

export const REPORTS = [
  {
    title: "Views by section",
    sql: `SELECT if(${SECTION} = '', 'landing', ${SECTION}) AS section,
    count() AS views, uniq(person_id) AS visitors
  FROM events WHERE ${MARKETING_VIEWS}
  GROUP BY section ORDER BY views DESC LIMIT 50`,
  },
  {
    title: "Top pages",
    sql: `SELECT properties.$pathname AS page, count() AS views, uniq(person_id) AS visitors
  FROM events WHERE ${MARKETING_VIEWS}
  GROUP BY page ORDER BY views DESC LIMIT 50`,
  },
  {
    title: "Traffic sources",
    sql: `SELECT properties.$referring_domain AS source, properties.utm_source AS utm_source,
    uniq(person_id) AS visitors, count() AS views
  FROM events WHERE ${MARKETING_VIEWS}
  GROUP BY source, utm_source ORDER BY visitors DESC LIMIT 25`,
  },
  {
    title: "Countries",
    sql: `SELECT properties.$geoip_country_name AS country, uniq(person_id) AS visitors, count() AS views
  FROM events WHERE ${MARKETING_VIEWS}
  GROUP BY country ORDER BY visitors DESC LIMIT 25`,
  },
  {
    title: "Who viewed what (signed-up people)",
    personal: true,
    sql: `SELECT person.properties.email AS email, any(person.properties.company) AS company,
    properties.$pathname AS page, count() AS views, max(timestamp) AS last_seen
  FROM events WHERE ${MARKETING_VIEWS}
    AND person.properties.email IS NOT NULL AND person.properties.email != ''
  GROUP BY email, page ORDER BY email ASC, views DESC LIMIT 1000`,
  },
  {
    title: "Who viewed what (anonymous visitors)",
    personal: true,
    sql: `SELECT toString(person_id) AS visitor, any(properties.$geoip_country_name) AS country,
    any(properties.$geoip_city_name) AS city, any(properties.$referring_domain) AS source,
    count() AS views, arrayStringConcat(groupUniqArray(20)(properties.$pathname), ' ') AS pages,
    max(timestamp) AS last_seen
  FROM events WHERE ${MARKETING_VIEWS}
    AND (person.properties.email IS NULL OR person.properties.email = '')
  GROUP BY visitor ORDER BY views DESC LIMIT 200`,
  },
];

export const withDays = (sql, days) => sql.replaceAll("{days}", String(days));
