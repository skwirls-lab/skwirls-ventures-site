import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function Markdown({ markdown }: { markdown: string }) {
  return (
    <div className="archives-prose prose-stone prose-headings:font-display prose-a:text-azureFlame prose-a:no-underline hover:prose-a:underline prose-strong:text-ink">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
    </div>
  );
}
