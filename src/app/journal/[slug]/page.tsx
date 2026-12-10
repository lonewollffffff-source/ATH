import Link from "next/link";

export const dynamic = "force-dynamic";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Article = {
  slug: string;
  title: string;
  dek: string | null;
  body_markdown: string;
  section: string;
  author_name: string | null;
  published_at: string;
  is_sponsored: boolean;
  sponsor_name: string | null;
};

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!supabase) notFound();
  const { data, error } = await supabase
    .from("editorial_articles")
    .select("slug,title,dek,body_markdown,section,author_name,published_at,is_sponsored,sponsor_name")
    .eq("slug", slug)
    .eq("status", "published")
    .lte("published_at", new Date().toISOString())
    .maybeSingle();
  if (error || !data) notFound();
  const article = data as Article;
  return (
    <main className="search-page">
      <header className="header">
        <Link className="logo" href="/">ath<span>.</span></Link>
        <Link className="header-cta" href="/journal"><ArrowLeft size={15}/> Journal</Link>
      </header>
      <article className="article-detail">
        <p className="eyebrow">{article.section}{article.is_sponsored ? " · PARTNER CONTENT" : ""}</p>
        <h1>{article.title}</h1>
        {article.dek && <p className="article-dek">{article.dek}</p>}
        <div className="article-meta">
          {article.author_name && <span>By {article.author_name}</span>}
          <time dateTime={article.published_at}>{new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric" }).format(new Date(article.published_at))}</time>
          {article.is_sponsored && article.sponsor_name && <span>In partnership with {article.sponsor_name}</span>}
        </div>
        <div className="article-body">{article.body_markdown}</div>
        <Link className="dark-button" href="/journal"><ArrowLeft size={15}/> Back to the journal</Link>
      </article>
    </main>
  );
}
