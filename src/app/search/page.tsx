import Link from "next/link";

export const dynamic = "force-dynamic";
import { ArrowLeft, ArrowUpRight, Search } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const params = await searchParams;
  const query = (params.q || "").trim();
  let results: { id: string; name: string; slug: string }[] = [];
  let message = "Enter a place or destination to begin your search.";
  if (query && supabase) {
    const { data } = await supabase.from("businesses").select("id,name,slug").eq("status", "approved").ilike("name", "%" + query + "%").order("name").limit(30);
    results = data || [];
    message = results.length ? "" : "No approved listings match that search yet. Try another name.";
  } else if (query) {
    message = "The directory search will be available once the Supabase connection is configured.";
  }
  return <main className="search-page">
    <header className="header"><Link className="logo" href="/">ath<span>.</span></Link><Link className="header-cta" href="/"><ArrowLeft size={15}/> Back to ATH</Link></header>
    <section className="search-results">
      <p className="eyebrow">THE ATH DIRECTORY</p><h1>Find a place.</h1>
      <form className="search" action="/search"><Search size={18}/><input name="q" defaultValue={query} placeholder="Search by business name..." aria-label="Search by business name"/><button>Search <ArrowUpRight size={15}/></button></form>
      {query && <p className="result-label">SEARCH RESULTS FOR “{query}”</p>}
      {results.length ? <div className="results-list">{results.map((item)=><Link className="result-row" href={"/place/"+item.slug} key={item.id}><span>{item.name}</span><ArrowUpRight size={17}/></Link>)}</div> : <div className="empty"><span>—</span><h3>{query ? "Nothing verified to show." : "Start with a name."}</h3><p>{message}</p></div>}
    </section>
  </main>;
}
