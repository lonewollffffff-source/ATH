import Link from "next/link";

export const dynamic = "force-dynamic";
import { ArrowUpRight, Search } from "lucide-react";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import type { Business, Category } from "@/lib/types";

async function getData() {
  if (!supabase) return { categories: [] as Category[], places: [] as Business[] };
  try {
    const [cats, businesses] = await Promise.all([
      supabase.from("categories").select("id,name,slug").eq("is_active", true).is("parent_id", null).order("name").limit(8),
      supabase.from("businesses").select("id,name,slug,short_description").eq("status", "approved").order("name").limit(4),
    ]);
    return {
      categories: (cats.error ? [] : cats.data ?? []) as Category[],
      places: (businesses.error ? [] : businesses.data ?? []) as Business[],
    };
  } catch {
    return { categories: [] as Category[], places: [] as Business[] };
  }
}
const features = [{n:"01",t:"Places worth knowing",d:"Hotels, restaurants, stays and destinations"},{n:"02",t:"The hospitality edit",d:"Ideas, people, design and culture"},{n:"03",t:"Inside the industry",d:"Perspectives shaping what comes next"}];
export default async function HomePage() {
 const {categories,places}=await getData();
 const fallback=["Hotels & stays","Restaurants","Cafés & bakeries","Experiences"];
 const shown=categories.length?categories:fallback.map((name,i)=>({id:String(i),name,slug:""}));
 return <main>
  <div className="topline">AN INDIA-FIRST VIEW OF HOSPITALITY <i>·</i> PLACES, PERSPECTIVES & INDUSTRY</div>
  <header className="header"><Link className="logo" href="/">ath<span>.</span></Link><nav><a href="#discover">Discover</a><Link href="/journal">Journal</Link><a href="#about">About ATH</a></nav><Link className="header-cta" href="#discover">Explore ATH <ArrowUpRight size={15}/></Link></header>
  <section className="hero"><div className="hero-copy"><p className="eyebrow">A NEW PERSPECTIVE ON HOSPITALITY</p><h1>Not just where<br/>to go. <em>What’s next.</em></h1><p className="lead">A considered guide to the places, people and ideas shaping hospitality across India.</p><a className="dark-button" href="#discover">Discover hospitality <ArrowUpRight size={16}/></a></div><div className="hero-art" aria-label="Abstract architectural study of a light-filled hospitality space"><div className="sun"/><div className="architecture"/><div className="arch"/><div className="shade"/><div className="art-label">THE ART OF ARRIVING <span>01 / 04</span></div></div><div className="hero-foot"><span>01</span><span>INDIA, IN FOCUS</span><span>EST. 2026</span></div></section>
  <section className="intro" id="about"><p>HOSPITALITY, SEEN DIFFERENTLY.</p><div>From independent hideaways to the people reimagining the industry — ATH brings the wider hospitality landscape into focus.</div></section>
  <section className="section" id="discover"><div className="section-title"><div><p className="eyebrow">FIND YOUR NEXT PLACE</p><h2>Explore <em>hospitality.</em></h2></div><small>A growing directory<br/>of places across India</small></div><form className="search" action="/search"><Search size={18}/><input name="q" placeholder="Search hotels, restaurants, destinations..." aria-label="Search hospitality"/><button>Search <ArrowUpRight size={15}/></button></form><div className="categories">{shown.map((c,i)=><a className="category" href={c.slug?"/category/"+c.slug:"/search"} key={c.id}><small>0{i+1}</small><strong>{c.name}</strong><ArrowUpRight size={17}/></a>)}</div></section>
  <section className="section directory"><div className="section-title"><div><p className="eyebrow">THE ATH DIRECTORY</p><h2>Places, with <em>purpose.</em></h2></div><small>Only approved listings<br/>are shown here</small></div>{places.length?<div className="place-grid">{places.map(p=><Link className="place" href={"/place/"+p.slug} key={p.id}><div className="place-image">ATH DIRECTORY</div><h3>{p.name}</h3><p>{p.short_description||"A place in the ATH directory."}</p><span className="place-open">View listing <ArrowUpRight size={14}/></span></Link>)}</div>:<div className="empty"><span>—</span><h3>The directory is taking shape.</h3><p>We’re building a considered collection of hospitality places. Verified listings will appear here as they’re approved.</p></div>}{!isSupabaseConfigured&&<p className="config-note">Connect the public Supabase project settings to display approved directory data.</p>}</section>
  <section className="journal" id="journal"><div><p className="eyebrow">BEYOND THE DESTINATION</p><h2>More than a place.<br/><em>A point of view.</em></h2></div><div className="feature-list">{features.map(f=><Link className="feature" href="/journal" key={f.n}><span>{f.n}</span><div><h3>{f.t}</h3><p>{f.d}</p></div><ArrowUpRight size={19}/></Link>)}</div></section>
  <footer><Link className="logo" href="/">ath<span>.</span></Link><p>Not just where to go. What’s shaping hospitality.</p><div><a href="https://www.instagram.com/allthingshospitalityindia/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13}/></a><span>© 2026 ATH</span></div></footer>
 </main>;
}
