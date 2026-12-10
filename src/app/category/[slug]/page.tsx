import Link from "next/link";

export const dynamic = "force-dynamic";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!supabase) notFound();
  const { data } = await supabase.from("categories").select("id,name,slug").eq("slug", slug).eq("is_active", true).maybeSingle();
  if (!data) notFound();
  return <main className="search-page">
    <header className="header"><Link className="logo" href="/">ath<span>.</span></Link><Link className="header-cta" href="/"><ArrowLeft size={15}/> Back to ATH</Link></header>
    <section className="place-detail"><p className="eyebrow">EXPLORE THE DIRECTORY</p><h1>{data.name}</h1><p className="detail-copy">We’re building this part of the ATH directory with verified hospitality information. Approved places will appear here as category data is connected.</p><Link className="dark-button" href="/search">Search all places</Link></section>
  </main>;
}
