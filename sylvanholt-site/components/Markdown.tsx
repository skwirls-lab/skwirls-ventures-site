import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function Markdown({ markdown }: { markdown: string }) {
  return (
    <div className="archives-prose prose-stone prose-headings:font-display prose-headings:text-ink prose-p:text-ink/85 prose-li:text-ink/85 prose-strong:text-ink prose-a:text-azureFlame prose-a:no-underline hover:prose-a:underline prose-hr:border-ink/15 prose-blockquote:border-ember/40 prose-blockquote:text-ink/80 prose-img:rounded-xl prose-img:shadow-lore">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
    </div>
  );
}
