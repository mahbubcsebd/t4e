// FAQ block in tutorial markdown: <section data-faq> with one <h3> question and one <p> answer per item.
// The FAQPage schema is built from that same HTML, so the markup and the schema can never differ.
const FAQ_SECTION = /<section data-faq>([\s\S]*?)<\/section>/;
const FAQ_ITEM = /<h3[^>]*>([\s\S]*?)<\/h3>\s*<p[^>]*>([\s\S]*?)<\/p>/g;

const toText = (html) => html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

export function extractFaq(content) {
  const section = FAQ_SECTION.exec(content || "");
  if (!section) return [];
  return [...section[1].matchAll(FAQ_ITEM)].map(([, question, answer]) => ({
    question: toText(question),
    answer: toText(answer),
  }));
}

export function buildFaqLd(faq) {
  if (!faq.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}
