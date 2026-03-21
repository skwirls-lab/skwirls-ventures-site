import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";
import Image from "next/image";

// Custom MDX components with dual-color theme styling
const components = {
  h1: (props: any) => (
    <h1 className="text-3xl md:text-4xl font-[var(--font-playfair)] mt-8 mb-4 text-neutral-100 animate-fade-in" {...props} />
  ),
  h2: (props: any) => (
    <h2 className="text-2xl md:text-3xl font-[var(--font-playfair)] mt-12 mb-4 text-neutral-100 relative inline-block animate-on-scroll" {...props}>
      <span className="relative">
        {props.children}
        <span className="absolute -bottom-2 left-0 right-0 h-[2px] bg-gradient-to-r from-mist to-ember"></span>
      </span>
    </h2>
  ),
  h3: (props: any) => <h3 className="text-xl md:text-2xl font-[var(--font-playfair)] mt-8 mb-3 text-neutral-100" {...props} />,
  h4: (props: any) => <h4 className="text-lg md:text-xl font-semibold mt-6 mb-2 text-neutral-100" {...props} />,
  p: (props: any) => <div className="text-neutral-300 leading-relaxed my-4" {...props} />,
  a: (props: any) => <a className="text-mist no-underline hover:text-mistDeep transition-colors" {...props} />,
  strong: (props: any) => <strong className="text-neutral-100 font-semibold" {...props} />,
  em: (props: any) => <em className="text-neutral-300 italic" {...props} />,
  ul: (props: any) => <ul className="list-none pl-0 text-neutral-300 space-y-2 my-4" {...props} />,
  ol: (props: any) => <ol className="list-decimal list-inside text-neutral-300 space-y-2 my-4" {...props} />,
  li: (props: any) => (
    <li className="flex items-start gap-2 text-neutral-300">
      <span className="text-ember text-xl mt-0.5">▸</span>
      <span>{props.children}</span>
    </li>
  ),
  img: (props: any) => (
    <div className="my-8 rounded-xl overflow-hidden border-2 border-transparent bg-gradient-to-r from-mist/20 to-ember/20 p-1">
      <div className="relative w-full aspect-video bg-barkSurface rounded-lg overflow-hidden">
        <Image
          src={props.src}
          alt={props.alt || ""}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 800px"
        />
      </div>
    </div>
  ),
  hr: (props: any) => (
    <hr className="my-12 border-0 h-[2px] bg-gradient-to-r from-transparent via-mist/30 via-50% via-ember/30 to-transparent" {...props} />
  ),
};

export const metadata = {
  title: "About - John 'Skwirls' Crowley",
  description: "Builder, creator, storyteller, husband, dad, and technology strategist. My journey from military kid to technologist, musician, and entrepreneur.",
};

async function getAboutContent() {
  const filePath = path.join(process.cwd(), "content", "about-bio.mdx");
  const fileContents = fs.readFileSync(filePath, "utf8");
  const { content } = matter(fileContents);
  
  const { content: compiledContent } = await compileMDX({
    source: content,
    components,
    options: { parseFrontmatter: false }
  });
  
  return compiledContent;
}

export default async function About() {
  const content = await getAboutContent();

  return (
    <div className="space-y-12">
      {/* Header */}
      <header className="space-y-4 animate-fade-in">
        <h1 className="h1 font-[var(--font-playfair)]">
          About John <span className="bg-gradient-to-r from-mist to-ember bg-clip-text text-transparent">"Skwirls"</span> Crowley
        </h1>
        <p className="lead text-neutral-300">
          Builder, creator, storyteller, husband, dad, and technology strategist.
        </p>
      </header>

      {/* Bio Content */}
      <article 
        className="section card-hover animate-on-scroll relative"
        style={{ animationDelay: '0.1s' }}
      >
        <div 
          className="absolute top-0 left-0 right-0 h-[2px]"
          style={{
            background: "linear-gradient(to right, rgba(78, 177, 176, 0.4), rgba(230, 169, 58, 0.4))"
          }}
        />
        <div className="section-pad max-w-none prose-style">
          {content}
        </div>
      </article>
    </div>
  );
}
