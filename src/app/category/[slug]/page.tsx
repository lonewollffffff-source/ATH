import Link from "next/link";
import { ArrowLeft, ArrowUpRight, MapPin } from "lucide-react";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
export const dynamic = "force-dynamic";
type Result={id:string;name:string;slug:string;short_description?:string|null};
export default async function CategoryPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;if(!supabase)notFound();
 const {data:category}=await supabase.from("categories").select("id,name,slug,parent_id").eq("slug",slug).eq("is_active",true).maybeSingle();if(!category)notFound();
 const {data:children}=await supabase.from("categories").select("id,name,slug").eq("parent_id",category.id).eq("is_active",true);
 const ids=[category.id,...(children??[]).map(x=>x.id)];
 const {data:links}=await supabase.from("business_category_links").select("business_id").in("category_id",ids);
 const businessIds=[...new Set((links??[]).map(x=>x.business_id as string))];
 let places:Result[]=[];if(businessIds.length){const r=await supabase.from("businesses").select("id,name,slug,short_description").eq("status","approved").in("id",businessIds).order("name").limit(60);places=(r.data??[]) as Result[];}
 return <main className="search-page"><header className="header"><Link className="logo" href="/">ath<span>.</span></Link><Link className="header-cta" href="/search"><ArrowLeft size={15}/> Directory</Link></header><section className="search-results"><p className="eyebrow">ATH DIRECTORY · EXPLORE BY CATEGORY</p><h1>{category.name}<em>.</em></h1><p className="detail-copy">Explore approved hospitality listings in this category. The concept preview keeps unverified businesses out of the results.</p>
 {(children??[]).length>0&&<div className="browse-categories">{(children??[]).map(c=><Link href={"/category/"+c.slug} key={c.id}>{c.name}<ArrowUpRight size={12}/></Link>)}</div>}
 {places.length?<div className="results-list">{places.map(p=><Link className="result-row" href={"/place/"+p.slug} key={p.id}><span><strong>{p.name}</strong>{p.short_description&&<small>{p.short_description}</small>}</span><ArrowUpRight size={17}/></Link>)}</div>:<div className="empty"><MapPin size={20}/><h3>This collection is taking shape.</h3><p>There are no approved listings in this category yet. New places appear after their details are reviewed.</p><Link className="dark-button" href="/search">Search all hospitality <ArrowUpRight size={14}/></Link></div>}
 </section></main>;
}