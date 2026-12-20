import React from "react";

// Replaces {date} with a <time> element and {link} with the given node. Keeps the rest as text.
export function fillDate(text, dateLabel, iso, link) {
  const parts = text.split(/(\{date\}|\{link\})/g);
  return parts.map((part, i) => {
    if (part === "{date}") return <time key={i} dateTime={iso}>{dateLabel}</time>;
    if (part === "{link}") return <React.Fragment key={i}>{link}</React.Fragment>;
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}
