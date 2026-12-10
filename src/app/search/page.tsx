import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Search } from "lucide-react";
import { supabase } from "@/lib/supabase";
export const dynamic = "force-dynamic";
type Category = {id:string;name:string;slug:string;parent_id:string|null};
type Result = {id:string;name:string;slug:string;short_description?:string|null};
export default async function SearchPage({searchParams}:{searchParams:Promise<{q?:string;category?:string}>}){
 const params=await searchParams; const query=(params.q||"").trim(); const categorySlug=(params.category||"").trim();
 let results:Result[]=[];let categories:Category[]=[];let categoryName="";
 if(supabase){
  const c=await supabase.from("categories").select("id,name,slug,parent_id").eq("is_active",true).order("name");
  categories=(c.error?[]:c.data??[]) as Category[];
  if(categorySlug){const selected=categories.find(x=>x.slug===categorySlug);categoryName=selected?.name||"";if(selected){const ids=[selected.id,...categories.filter(x=>x.parent_id===selected.id).map(x=>x.id)];const links=await supabase.from("business_category_links").select("business_id").in("category_id",ids);const businessIds=(links.data??[]).map(x=>x.business_id as string);if(businessIds.length){let req=supabase.from("businesses").select("id,name,slug,short_description").eq("status","approved").in("id",businessIds).order("name").limit(40);if(query)req=req.ilike("name","%"+query+"%");const out=await req;results=(out.data??[]) as Result[];}}}
  else if(query){const out=await supabase.from("businesses").select("id,name,slug,short_description").eq("status","approved").ilike("name","%"+query+"%").order("name").limit(40);results=(out.data??[]) as Result[];}
 }
 const parents=categories.filter(x=>!x.parent_id);
 return <main className="search-page"><header className="header"><Link className="logo" href="/">ath<span>.</span></Link><Link className="header-cta" href="/"><ArrowLeft size={15}/> Back to ATH</Link></header>
 <section className="search-results"><p className="eyebrow">THE ATH DIRECTORY · INDIA</p><h1>Find your <em>place.</em></h1><p className="detail-copy">Search stays, restaurants, cafés, venues, experiences and the wider hospitality industry.</p>
 <form className="search-filter-form" action="/search"><div className="search"><Search size={18}/><input name="q" defaultValue={query} placeholder="Search a business or place name..." aria-label="Search by business name"/><button type="submit">Search <ArrowUpRight size={15}/></button></div><label className="filter-label">EXPLORE BY CATEGORY<select name="category" defaultValue={categorySlug}><option value="">All hospitality</option>{parents.map(parent=><optgroup label={parent.name} key={parent.id}>{categories.filter(x=>x.parent_id===parent.id).map(child=><option value={child.slug} key={child.id}>{child.name}</option>)}</optgroup>)}{categories.filter(x=>!x.parent_id).map(parent=><option value={parent.slug} key={"parent-"+parent.id}>{parent.name}</option>)}</select></label></form>
 {(query||categorySlug)&&<p className="result-label">{categoryName?categoryName.toUpperCase()+" · ":""}{query?"SEARCH FOR “"+query.toUpperCase()+"”":"APPROVED DIRECTORY RESULTS"}</p>}
 {results.length?<div className="results-list">{results.map(item=><Link className="result-row" href={"/place/"+item.slug} key={item.id}><span><strong>{item.name}</strong>{item.short_description&&<small>{item.short_description}</small>}</span><ArrowUpRight size={17}/></Link>)}</div>:<div className="empty"><span>—</span><h3>{query||categorySlug?"No approved listings found yet.":"Start exploring."}</h3><p>{!supabase?"The directory will connect when the public database settings are configured.":query||categorySlug?"There are no approved listings matching these filters yet. The prototype keeps this space honest rather than inventing businesses.":"Choose a category above or search for a business name. Listings appear after review."}</p></div>}
 <div className="browse-categories"><p className="eyebrow">BROWSE THE LANDSCAPE</p><div>{categories.map(c=><Link href={"/search?category="+c.slug} key={c.id}>{c.name}<ArrowUpRight size={12}/></Link>)}</div></div>
 </section></main>;
}