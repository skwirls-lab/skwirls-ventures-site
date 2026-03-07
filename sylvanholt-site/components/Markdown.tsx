import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Image from "next/image";

function resolveAssetSrc(src: string | undefined, assetBasePath: string | undefined): string | undefined {
  if (!src) return src;
  if (/^(https?:)?\/\//.test(src)) return src;
  if (src.startsWith("data:")) return src;
  if (src.startsWith("/")) return src;
  if (!assetBasePath) return src;

  const cleanBase = assetBasePath.replace(/^\/+/, "").replace(/\/+$/, "");
  const cleanSrc = src.replace(/^\.\//, "");
  return `/world-assets/${cleanBase}/${cleanSrc}`;
}

export default function Markdown({
  markdown,
  assetBasePath
}: {
  markdown: string;
  assetBasePath?: string;
}) {
  return (
    <div className="archives-prose prose-stone prose-headings:font-display prose-headings:text-ink prose-p:text-ink/85 prose-li:text-ink/85 prose-strong:text-ink prose-a:text-azureFlame prose-a:no-underline hover:prose-a:underline prose-hr:border-ink/15 prose-blockquote:border-ember/40 prose-blockquote:text-ink/80 prose-img:rounded-xl prose-img:shadow-lore">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          img: props => {
            const resolved = resolveAssetSrc(
              typeof props.src === "string" ? props.src : undefined,
              assetBasePath
            );
            if (!resolved) return null;

            return (
              <Image
                src={resolved}
                alt={typeof props.alt === "string" ? props.alt : ""}
                width={1200}
                height={800}
                sizes="100vw"
                className="w-full h-auto"
                unoptimized
              />
            );
          }
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
