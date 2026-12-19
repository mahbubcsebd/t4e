import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import Link from "@/components/ui/AppLink";
import { localizeContentHref } from "@/lib/localizeContentHref";
import { imgVariantProps } from "@/lib/optimizedImage";

// Rendered on the server at build time, so the markdown libraries never ship to the browser.
export default function TutorialMarkdown({ content, currentLang }) {
  return (
    <ReactMarkdown 
    rehypePlugins={[rehypeRaw]}
    components={{
      // Article images sit below the fold: don't compete with CSS/JS on first load
      // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
      img: ({ node, ...props }) => <img loading="lazy" decoding="async" {...props} {...imgVariantProps(props.src)} />,
      a: ({ node, ...props }) => {
        const href = props.href || "";
        if (href.startsWith("/")) {
          return (
            <Link {...props} href={localizeContentHref(href, currentLang)} />
          );
        }
        return <Link href={href} target="_blank" rel="noopener noreferrer" {...props} />;
      }
    }}
  >
    {content}
  </ReactMarkdown>
  );
}
