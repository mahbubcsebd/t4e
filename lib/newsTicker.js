// Home news ticker settings. Copy lives in dictionaries (newsTicker.*).
// Two demo placements: "stack" (3 rows, hero) and "row" (slim bar above header).
// Open /?news=row or /?news=stack to see just one; no param shows both.

// Bump the suffix after changing headlines to show the ticker again to
// visitors who dismissed it. A variant name is appended per placement.
export const NEWS_TICKER_STORAGE_KEY = "t4e-news-dismissed-v1";

export const NEWS_PIXELS_PER_SECOND = { row: 45, stack: 22 };
export const NEWS_MIN_LOOP_SECONDS = 12;
