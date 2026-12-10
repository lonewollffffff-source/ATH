import Link from "next/link";

export const dynamic = "force-dynamic";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { supabase } from "@/lib/supabase";

type Article = {
  id: string;
  slug: string;
  title: string;
  dek: string | null;
  section: string;
  published_at: string;
  is_sponsored: boolean;
};

async function getArticles(): Promise<Article[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("editorial_articles")
    .select("id,slug,title,dek,section,published_at,is_sponsored")
    .eq("status", "published")
    .lte("published_at", new Date().toISOString())
    .order("published_at", { ascending: false })
    .limit(30);
  if (error) return [];
  return (data ?? []) as Article[];
}

export default async function JournalPage() {
  const articles = await getArticles();
  return (
    <main className="search-page">
      <header className="header">
        <Link className="logo" href="/">ath<span>.</span></Link>
        <Link className="header-cta" href="/"><ArrowLeft size={15}/> Back to ATH</Link>
      </header>
      <section className="search-results">
        <p className="eyebrow">THE ATH JOURNAL · INDIA AND BEYOND</p>
        <h1>Stories that shape<br/><em>hospitality.</em></h1>
        <p className="detail-copy">Ideas, places, people and perspectives from across the hospitality landscape.</p>
        {articles.length ? (
          <div className="journal-grid">
            {articles.map((article) => (
              <article className="journal-card" key={article.id}>
                <p className="eyebrow">{article.section}{article.is_sponsored ? " · PARTNER CONTENT" : ""}</p>
                <h2><Link href={"/journal/" + article.slug}>{article.title}<ArrowUpRight size={18}/></Link></h2>
                {article.dek && <p>{article.dek}</p>}
                <time dateTime={article.published_at}>{new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric" }).format(new Date(article.published_at))}</time>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty">
            <span>—</span><h3>The journal is being prepared.</h3>
            <p>Original stories will appear here after editorial review and publication. We do not publish placeholder articles.</p>
          </div>
        )}
      </section>
      <footer><Link className="logo" href="/">ath<span>.</span></Link><p>Not just where to go. What’s shaping hospitality.</p><span>© 2026 ATH</span></footer>
    </main>
  );
}
