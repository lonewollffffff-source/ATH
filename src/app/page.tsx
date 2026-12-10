import Link from "next/link";
import { ArrowUpRight, Search, MapPin, UtensilsCrossed, BedDouble, PartyPopper, Compass, Building2 } from "lucide-react";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import type { Business } from "@/lib/types";

export const dynamic = "force-dynamic";
type CategoryRow = { id: string; name: string; slug: string; parent_id: string | null };
async function getData() {
  if (!supabase) return { categories: [] as CategoryRow[], places: [] as Business[] };
  try {
    const [cats, businesses] = await Promise.all([
      supabase.from("categories").select("id,name,slug,parent_id").eq("is_active", true).order("name"),
      supabase.from("businesses").select("id,name,slug,short_description").eq("status", "approved").order("name").limit(4),
    ]);
    return { categories: (cats.error ? [] : cats.data ?? []) as CategoryRow[], places: (businesses.error ? [] : businesses.data ?? []) as Business[] };
  } catch { return { categories: [] as CategoryRow[], places: [] as Business[] }; }
}
const groups = [
  { title: "Stays & accommodation", intro: "From landmark hotels to independent places to stay.", icon: BedDouble, terms: ["Hotels", "Resorts", "Boutique hotels", "Heritage hotels", "Motels", "Homestays", "Villas", "Hostels", "Guesthouses", "Serviced apartments", "Retreats", "Eco stays"] },
  { title: "Food & beverage", intro: "Places to eat, meet, taste and gather.", icon: UtensilsCrossed, terms: ["Restaurants", "Fine dining", "Casual dining", "Cafés", "Bakeries", "Bistros", "Food courts", "Quick service restaurants", "Cloud kitchens", "Catering", "Dessert shops", "Food experiences"] },
  { title: "Events & venues", intro: "Spaces for celebrations, meetings and occasions.", icon: PartyPopper, terms: ["Banquet halls", "Wedding venues", "Convention centres", "Conference venues", "Meeting rooms", "Event spaces", "Outdoor venues", "Event planners"] },
  { title: "Experiences & destinations", intro: "Discover the places and experiences around the stay.", icon: Compass, terms: ["Wellness retreats", "Spas", "Cultural experiences", "Guided tours", "Adventure stays", "Nature escapes", "Destination experiences", "Attractions"] },
  { title: "Hospitality & services", intro: "The people, businesses and services behind the industry.", icon: Building2, terms: ["Hospitality groups", "Property management", "Travel operators", "Hospitality consultants", "Culinary professionals", "Food service providers", "Hospitality education", "Suppliers & partners"] },
];
const demoPlaces = [
  { name: "The Courtyard House", type: "BOUTIQUE STAY", note: "Illustrative property profile", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85", alt: "Warm contemporary hotel interior" },
  { name: "The Table Room", type: "RESTAURANT", note: "Illustrative restaurant profile", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=85", alt: "Restaurant table setting" },
  { name: "Coastline Retreat", type: "RESORT", note: "Illustrative resort profile", image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=85", alt: "Resort swimming pool" },
];
const menuItems = [
  { name: "Seasonal garden plate", kind: "FROM THE SAMPLE MENU", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=85", alt: "Fresh seasonal salad" },
  { name: "Slow brunch table", kind: "CAFÉ & BRUNCH", image: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=700&q=85", alt: "Brunch table with pastries and coffee" },
  { name: "Chef's tasting course", kind: "DINING EXPERIENCE", image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=85", alt: "Thoughtfully plated food" },
];
export default async function HomePage() {
  const { categories, places } = await getData();
  const parents = categories.filter(c => !c.parent_id);
  const categoryFor = (name: string) => categories.find(c => c.name.toLowerCase() === name.toLowerCase());
  return <main className="ath-home">
    <div className="topline"><span>AN INDEPENDENT VIEW OF INDIAN HOSPITALITY</span><span className="topline-right">PLACES · PERSPECTIVES · INDUSTRY</span></div>
    <header className="header"><Link className="logo" href="/" aria-label="ATH home">ath<span>.</span></Link><nav aria-label="Main navigation"><a href="#discover">Discover</a><a href="#landscape">The landscape</a><Link href="/journal">Journal</Link></nav><Link className="header-cta" href="/search">Explore the directory <ArrowUpRight size={15}/></Link></header>

    <section className="hero">
      <div className="hero-image" role="img" aria-label="Contemporary hospitality interior"><div className="hero-image-shade"/><div className="hero-image-caption"><span>THE HOSPITALITY EDIT</span><span>INDIA · 2026</span></div></div>
      <div className="hero-copy"><p className="eyebrow">A NEW PERSPECTIVE ON HOSPITALITY</p><h1>Every place<br/>has a story.<br/><em>Find yours.</em></h1><p className="lead">A considered guide to the places, people and ideas shaping hospitality across India — from the first welcome to the last detail.</p><div className="hero-actions"><Link className="dark-button" href="/search">Discover hospitality <ArrowUpRight size={16}/></Link><Link className="text-link" href="/journal">Read the journal <ArrowUpRight size={15}/></Link></div><div className="hero-note"><span>01 / THE INDIA EDIT</span><span>AN OPENING CHAPTER</span></div></div>
    </section>

    <section className="manifesto" id="about"><p className="eyebrow">HOSPITALITY, SEEN DIFFERENTLY</p><div><span>Not just a place to stay.</span> A whole world of places to eat, meet, celebrate, explore and belong. ATH brings the hospitality landscape into one considered view.</div><span className="manifesto-mark">ATH / 01</span></section>

    <section className="section discover-section" id="discover"><div className="section-heading"><div><p className="eyebrow">START YOUR DISCOVERY</p><h2>Find your <em>place.</em></h2></div><p className="section-aside">Search across the<br/>hospitality landscape</p></div><form className="search" action="/search"><Search size={18}/><input name="q" placeholder="Search a name, place or destination..." aria-label="Search hospitality"/><button type="submit">Search <ArrowUpRight size={15}/></button></form><div className="quick-links">{["Hotels","Resorts","Motels","Restaurants","Cafés","Homestays","Banquet halls","Experiences"].map(label=>{const c=categoryFor(label);return <Link href={c?"/category/"+c.slug:"/search?q="+encodeURIComponent(label)} key={label}>{label}<ArrowUpRight size={13}/></Link>;})}</div></section>

    <section className="section landscape-section" id="landscape"><div className="section-heading"><div><p className="eyebrow">THE WORLD OF ATH</p><h2>One industry.<br/><em>Many worlds.</em></h2></div><p className="section-aside">Explore by category<br/>and discover what connects them.</p></div>
      <div className="landscape-grid">{groups.map((g,i)=>{const Icon=g.icon;const parent=parents.find(p=>p.name.toLowerCase().includes(g.title.split(" ")[0].toLowerCase()));return <article className="landscape-card" key={g.title}><div className="landscape-card-top"><span>0{i+1}</span><Icon size={21}/></div><h3>{g.title}</h3><p>{g.intro}</p><div className="landscape-tags">{g.terms.map(term=>{const c=categoryFor(term);return <Link href={c?"/category/"+c.slug:"/search?q="+encodeURIComponent(term)} key={term}>{term}</Link>;})}</div><Link className="landscape-more" href={parent?"/category/"+parent.slug:"/search"}>Explore this world <ArrowUpRight size={15}/></Link></article>;})}</div>
    </section>

    <section className="editorial-section"><div className="section-heading editorial-heading"><div><p className="eyebrow">THE ATH JOURNAL</p><h2>Beyond the <em>address.</em></h2></div><Link className="text-link light-link" href="/journal">Explore the journal <ArrowUpRight size={15}/></Link></div><div className="editorial-grid">
      <article className="editorial-card"><Link href="/journal" className="editorial-image-link"><img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1100&q=85" alt="Hotel exterior and pool" loading="lazy"/><span className="image-arrow"><ArrowUpRight size={18}/></span></Link><div className="editorial-meta"><span>STAYS & DESTINATIONS</span><span>01</span></div><h3><Link href="/journal">Places worth the journey</Link></h3><p>A closer look at stays, destinations and experiences with a story to tell.</p></article>
      <article className="editorial-card"><Link href="/journal" className="editorial-image-link"><img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1100&q=85" alt="Restaurant dining table" loading="lazy"/><span className="image-arrow"><ArrowUpRight size={18}/></span></Link><div className="editorial-meta"><span>FOOD & DRINK</span><span>02</span></div><h3><Link href="/journal">The art of the table</Link></h3><p>Restaurants, cafés and the people shaping how India eats.</p></article>
      <article className="editorial-card"><Link href="/journal" className="editorial-image-link"><img src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1100&q=85" alt="Contemporary architectural design" loading="lazy"/><span className="image-arrow"><ArrowUpRight size={18}/></span></Link><div className="editorial-meta"><span>DESIGN & CULTURE</span><span>03</span></div><h3><Link href="/journal">Designing the experience</Link></h3><p>Spaces, service and ideas moving hospitality forward.</p></article>
    </div></section>

    <section className="section featured-section"><div className="section-heading"><div><p className="eyebrow">A TASTE OF THE DIRECTORY</p><h2>Discover the <em>details.</em></h2></div><span className="demo-label">CONCEPT PREVIEW · SAMPLE PROFILES</span></div><div className="featured-grid">{demoPlaces.map((p,i)=><article className="featured-card" key={p.name}><div className="featured-photo"><img src={p.image} alt={p.alt} loading="lazy"/><span>DEMO PROFILE</span></div><div className="featured-meta">{p.type}<span>0{i+1}</span></div><h3>{p.name}</h3><p>{p.note} — illustrative content, not a verified business listing.</p><Link href="/search">Explore directory <ArrowUpRight size={14}/></Link></article>)}</div></section>

    <section className="menu-section"><div className="menu-intro"><p className="eyebrow">MENUS, MOMENTS & MORE</p><h2>Good things<br/>are <em>served.</em></h2><p>From a thoughtful breakfast to a chef-led tasting experience, discover the details that make hospitality memorable.</p><span className="demo-label">ILLUSTRATIVE MENU PHOTOGRAPHY</span><Link className="menu-cta" href="/menu">View the sample menu <ArrowUpRight size={14}/></Link></div><div className="menu-cards">{menuItems.map((m,i)=><article className="menu-card" key={m.name}><img src={m.image} alt={m.alt} loading="lazy"/><div><span>{m.kind}</span><h3>{m.name}</h3><small>Sample concept content</small></div></article>)}</div></section>

    <section className="journal-band"><div className="journal-band-copy"><p className="eyebrow">A WIDER VIEW</p><h2>Stories behind<br/>the <em>stay.</em></h2><p>Notes on places, food, design and the people making hospitality what it is — and what it could become.</p><Link className="light-button" href="/journal">Enter the journal <ArrowUpRight size={16}/></Link></div><div className="journal-band-image" role="img" aria-label="Warmly lit restaurant interior at dusk"><span>PLACES. PEOPLE. POINTS OF VIEW.</span></div></section>

    <footer className="footer"><div className="footer-main"><Link className="logo" href="/">ath<span>.</span></Link><p>Not just where to go.<br/>What’s shaping hospitality.</p><div className="footer-links"><Link href="/search">Directory</Link><Link href="/journal">Journal</Link><a href="https://www.instagram.com/allthingshospitalityindia/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13}/></a></div></div><div className="footer-bottom"><span>AN INDIA-FIRST VIEW OF HOSPITALITY</span><span>© 2026 ATH · CONCEPT PROTOTYPE</span></div></footer>
  </main>;
}