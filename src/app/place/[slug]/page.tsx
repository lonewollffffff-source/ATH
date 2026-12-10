import Link from "next/link";

export const dynamic = "force-dynamic";
import { ArrowLeft, MapPin } from "lucide-react";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default async function PlacePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!supabase) notFound();
  const { data } = await supabase.from("businesses").select("id,name,slug").eq("slug", slug).eq("status", "approved").maybeSingle();
  if (!data) notFound();
  return <main className="search-page">
    <header className="header"><Link className="logo" href="/">ath<span>.</span></Link><Link className="header-cta" href="/search"><ArrowLeft size={15}/> Directory</Link></header>
    <article className="place-detail"><p className="eyebrow">ATH DIRECTORY · APPROVED LISTING</p><h1>{data.name}</h1><p className="detail-note"><MapPin size={15}/> India</p><p className="detail-copy">This listing is part of the ATH hospitality directory. More verified details will be added as source information is reviewed.</p></article>
  </main>;
}
