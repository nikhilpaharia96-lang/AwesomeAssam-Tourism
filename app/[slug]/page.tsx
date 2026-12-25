import { notFound } from "next/navigation";
import data from "@/content/pages.json";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";

type Block = { type: string; text: string; src?: string };
const pages = data as Record<string, { title: string; blocks: Block[] }>;

// Most old pages share the title "Awesome Assam", so fall back to the file name.
function titleOf(slug: string) {
  const title = pages[slug]?.title;
  if (title && title !== "Awesome Assam") return title;
  return slug.replace(/1$/, "").split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  return { title: `${titleOf(params.slug)} | Awesome Assam` };
}

export default function OldPage({ params }: { params: { slug: string } }) {
  const page = pages[params.slug];
  if (!page) notFound();
  return (
    <>
    <SiteHeader />
    <main className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="my-8 font-display text-3xl font-bold md:text-4xl">{titleOf(params.slug)}</h1>
      {page.blocks.map((b, i) =>
        b.type === "img" ? (
          <img key={i} src={b.src} alt={b.text} loading="lazy" className="my-6 h-auto max-w-full rounded-2xl" />
        ) : b.type === "file" ? (
          <a key={i} href={b.src} className="my-3 block font-semibold underline">{b.text}</a>
        ) : b.type === "heading" ? (
          <h2 key={i} className="mb-3 mt-8 font-display text-2xl font-bold">{b.text}</h2>
        ) : (
          <p key={i} className="mb-3 leading-relaxed">{b.text}</p>
        )
      )}
    </main>
    <SiteFooter />
    </>
  );
}
