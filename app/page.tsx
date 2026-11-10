'use client'

import { useMemo, useState } from 'react'
import {
  ArrowRight,
  Bath,
  BedDouble,
  Check,
  ChevronDown,
  Compass,
  Home,
  MapPin,
  Menu,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react'

const properties = [
  { title: 'The Palm House', location: 'St. George, Grenada', price: '$2,450 / month', type: 'Villa', mode: 'Rent', beds: 3, baths: 2, image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85' },
  { title: 'Coral Bay Residence', location: 'Bridgetown, Barbados', price: '$685,000', type: 'Apartment', mode: 'Buy', beds: 2, baths: 2, image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85' },
  { title: 'Hillside Garden Flat', location: 'Castries, Saint Lucia', price: '$1,850 / month', type: 'Apartment', mode: 'Rent', beds: 2, baths: 1, image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85' },
]

const categories = [
  { name: 'Apartments & Flats', count: '24 properties', image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=85' },
  { name: 'Independent Houses', count: '18 properties', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85' },
  { name: 'Residential Rooms', count: '12 properties', image: 'https://images.unsplash.com/photo-1560185008-b033106af5c3?auto=format&fit=crop&w=900&q=85' },
  { name: 'Villas', count: '9 properties', image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=85' },
]

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [mode, setMode] = useState<'Rent' | 'Buy'>('Rent')
  const [location, setLocation] = useState('')
  const [notice, setNotice] = useState('')
  const shownProperties = useMemo(() => properties.filter((property) => property.mode === mode || mode === 'Rent'), [mode])

  function handleSearch(event: React.FormEvent) {
    event.preventDefault()
    setNotice(location ? `Showing ${mode.toLowerCase()} homes near ${location}.` : `Showing featured homes available to ${mode.toLowerCase()}.`)
  }

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
          <a href="#top" className="flex items-center gap-3" aria-label="Rent and Buy Homes home">
            <span className="grid size-10 place-items-center rounded-full bg-primary text-primary-foreground"><Home size={18} strokeWidth={1.8} /></span>
            <span className="font-serif text-xl font-semibold tracking-[-0.03em]">Rent &amp; Buy <span className="text-primary">Homes</span></span>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium text-white/80 lg:flex" aria-label="Primary navigation">
            <a className="text-white" href="#top">Home</a><a href="#properties">Rent</a><a href="#properties">Buy</a><a href="#about">About Us</a><a href="#contact">Contact</a>
          </nav>
          <a href="#submit" className="hidden rounded-full bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground shadow-lg shadow-accent/20 transition hover:-translate-y-0.5 hover:bg-accent/90 sm:inline-flex">List your property <ArrowRight className="ml-2" size={16} /></a>
          <button className="rounded-full bg-white/15 p-2 text-white lg:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
        {menuOpen && <nav className="mx-5 flex flex-col gap-4 rounded-2xl bg-primary p-5 text-sm text-primary-foreground shadow-xl lg:hidden" aria-label="Mobile navigation"><a href="#top" onClick={() => setMenuOpen(false)}>Home</a><a href="#properties">Rent &amp; Buy</a><a href="#about">About Us</a><a href="#contact">Contact</a><a className="font-semibold text-accent" href="#submit">List your property</a></nav>}
      </header>

      <section id="top" className="relative min-h-[690px] bg-primary px-5 pb-16 pt-36 text-primary-foreground sm:px-8 lg:min-h-[760px] lg:px-10 lg:pt-44">
        <div className="absolute inset-0 opacity-35" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=85)', backgroundPosition: 'center', backgroundSize: 'cover' }} />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/40" />
        <div className="relative mx-auto grid max-w-7xl items-end gap-12 lg:grid-cols-[1.08fr_.92fr]">
          <div className="max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-xs font-medium tracking-wide text-white/80 backdrop-blur"><Sparkles size={14} className="text-accent" /> Carefully selected island homes</div>
            <h1 className="max-w-xl font-serif text-5xl leading-[.98] tracking-[-0.05em] sm:text-7xl lg:text-[82px]">Find a place that feels like <em className="font-normal text-accent">home.</em></h1>
            <p className="mt-7 max-w-lg text-base leading-7 text-white/70 sm:text-lg">Discover considered homes, apartments and villas across the islands — collected and presented by a team that cares about the details.</p>
          </div>
          <div className="relative hidden aspect-[4/5] max-h-[470px] overflow-hidden rounded-[2rem] border border-white/20 shadow-2xl lg:block"><img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85" alt="Bright coastal living room with a view" className="size-full object-cover" /><div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl bg-primary/80 p-4 backdrop-blur"><div><p className="text-xs text-white/60">Featured this week</p><p className="mt-1 font-serif text-lg">The Palm House</p></div><span className="grid size-9 place-items-center rounded-full bg-accent text-accent-foreground"><ArrowRight size={16} /></span></div></div>
        </div>
        <form onSubmit={handleSearch} className="relative mx-auto mt-12 grid max-w-7xl gap-2 rounded-3xl bg-white p-2 text-foreground shadow-2xl sm:grid-cols-2 lg:mt-10 lg:grid-cols-[150px_1.4fr_1fr_1fr_auto] lg:rounded-full">
          <div className="flex rounded-full bg-muted p-1" role="group" aria-label="Property listing type"><button type="button" onClick={() => setMode('Rent')} className={`flex-1 rounded-full px-4 py-3 text-sm font-semibold transition ${mode === 'Rent' ? 'bg-primary text-white shadow' : 'text-muted-foreground'}`}>Rent</button><button type="button" onClick={() => setMode('Buy')} className={`flex-1 rounded-full px-4 py-3 text-sm font-semibold transition ${mode === 'Buy' ? 'bg-primary text-white shadow' : 'text-muted-foreground'}`}>Buy</button></div>
          <label className="flex items-center gap-3 rounded-full border border-border px-4 py-3 text-sm"><MapPin size={17} className="text-accent" /><span className="sr-only">Location</span><input value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Where would you like to live?" className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground" /></label>
          <label className="flex items-center gap-3 rounded-full border border-border px-4 py-3 text-sm text-muted-foreground"><Home size={17} className="text-accent" /><span className="sr-only">Property type</span><select className="w-full bg-transparent outline-none"><option>Any property type</option><option>Apartment</option><option>Villa</option><option>House</option></select><ChevronDown size={15} /></label>
          <label className="hidden items-center gap-3 rounded-full border border-border px-4 py-3 text-sm text-muted-foreground lg:flex"><SlidersHorizontal size={17} className="text-accent" /><span className="sr-only">Budget</span><select className="w-full bg-transparent outline-none"><option>Any budget</option><option>Under $2,000</option><option>$2,000 – $5,000</option><option>$500,000+</option></select><ChevronDown size={15} /></label>
          <button className="flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3 font-semibold text-accent-foreground transition hover:bg-accent/90" type="submit"><Search size={17} /> Search</button>
        </form>
        {notice && <p role="status" className="relative mx-auto mt-3 max-w-7xl text-center text-sm text-white/80 lg:text-left">{notice}</p>}
      </section>

      <section id="properties" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28"><div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="eyebrow">A considered collection</p><h2 className="mt-3 font-serif text-4xl tracking-[-0.04em] sm:text-5xl">Featured properties</h2></div><a href="#properties" className="group inline-flex items-center gap-2 text-sm font-semibold text-accent">View all homes <ArrowRight size={16} className="transition group-hover:translate-x-1" /></a></div><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{shownProperties.map((property) => <article key={property.title} className="group overflow-hidden rounded-[1.5rem] border border-border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-xl"><div className="relative aspect-[1.18] overflow-hidden"><img src={property.image} alt={`${property.title} property`} className="size-full object-cover transition duration-700 group-hover:scale-105" /><span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-primary backdrop-blur">For {property.mode}</span><button className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-white/85 text-primary backdrop-blur transition hover:bg-white" aria-label={`Save ${property.title}`}><Sparkles size={16} /></button></div><div className="p-5"><div className="flex items-start justify-between gap-3"><div><h3 className="font-serif text-2xl tracking-[-0.03em]">{property.title}</h3><p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground"><MapPin size={14} />{property.location}</p></div><p className="whitespace-nowrap text-sm font-bold text-accent">{property.price}</p></div><div className="mt-5 flex items-center gap-4 border-t border-border pt-4 text-sm text-muted-foreground"><span className="flex items-center gap-1.5"><BedDouble size={16} /> {property.beds} beds</span><span className="flex items-center gap-1.5"><Bath size={16} /> {property.baths} bath</span><span className="ml-auto">{property.type}</span></div><a href="#contact" className="mt-5 flex items-center justify-between rounded-xl bg-muted px-4 py-3 text-sm font-semibold transition group-hover:bg-primary group-hover:text-white">View details <ArrowRight size={16} /></a></div></article>)}</div></section>

      <section className="bg-secondary/50 px-5 py-20 sm:px-8 lg:px-10 lg:py-28"><div className="mx-auto max-w-7xl"><div className="mb-10"><p className="eyebrow">Find your fit</p><h2 className="mt-3 font-serif text-4xl tracking-[-0.04em] sm:text-5xl">Explore by property type</h2></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{categories.map((category) => <a href="#properties" key={category.name} className="group relative aspect-[.9] overflow-hidden rounded-[1.5rem] bg-primary"><img src={category.image} alt={category.name} className="size-full object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-95" /><div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent" /><div className="absolute inset-x-5 bottom-5 text-white"><p className="font-serif text-2xl">{category.name}</p><p className="mt-1 text-sm text-white/65">{category.count}</p></div></a>)}</div></div></section>

      <section id="about" className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:items-center lg:px-10 lg:py-32"><div><p className="eyebrow">Why Rent &amp; Buy Homes</p><h2 className="mt-4 max-w-lg font-serif text-4xl leading-tight tracking-[-0.04em] sm:text-5xl">A more thoughtful way to find your next address.</h2><p className="mt-6 max-w-lg leading-7 text-muted-foreground">We make the search feel simpler. Every listing is centrally managed, thoughtfully presented and backed by a helpful local team ready to answer your questions.</p><div className="mt-8 grid gap-5 sm:grid-cols-2">{['Centrally managed listings','Personal inspection where applicable','Clear, honest property details','Direct enquiry assistance'].map((item) => <div key={item} className="flex items-start gap-3 text-sm font-medium"><span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent/15 text-accent"><Check size={13} /></span>{item}</div>)}</div></div><div className="relative mx-auto w-full max-w-md"><div className="aspect-[.85] overflow-hidden rounded-[2rem]"><img src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=85" alt="Warmly styled island home interior" className="size-full object-cover" /></div><div className="absolute -bottom-6 -left-5 max-w-[215px] rounded-2xl bg-primary p-5 text-white shadow-xl"><ShieldCheck className="text-accent" size={24} /><p className="mt-3 font-serif text-xl">Clear from the first conversation.</p></div></div></section>

      <section id="submit" className="mx-5 mb-20 overflow-hidden rounded-[2rem] bg-accent px-6 py-14 text-accent-foreground sm:mx-8 sm:px-12 lg:mx-auto lg:max-w-7xl lg:px-20 lg:py-20"><div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center"><div><p className="eyebrow !text-accent-foreground/60">For property owners</p><h2 className="mt-3 max-w-xl font-serif text-4xl tracking-[-0.04em] sm:text-5xl">Have a property to share?</h2><p className="mt-5 max-w-xl leading-7 text-accent-foreground/75">Send us the details and photographs through WhatsApp. Our team reviews every submission before deciding what is right for the collection.</p></div><a href="https://wa.me/0000000000" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 font-semibold text-white transition hover:bg-primary/90">Submit via WhatsApp <ArrowRight size={17} /></a></div></section>

      <footer id="contact" className="bg-primary px-5 py-14 text-white sm:px-8 lg:px-10"><div className="mx-auto max-w-7xl"><div className="grid gap-10 border-b border-white/15 pb-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]"><div><div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-full bg-accent text-accent-foreground"><Home size={18} /></span><span className="font-serif text-xl">Rent &amp; Buy Homes</span></div><p className="mt-5 max-w-xs text-sm leading-6 text-white/60">A more considered way to discover homes and properties in the islands.</p></div><div><p className="footer-label">Explore</p><div className="mt-4 flex flex-col gap-3 text-sm text-white/65"><a href="#properties">Rent a home</a><a href="#properties">Buy a home</a><a href="#properties">Featured properties</a></div></div><div><p className="footer-label">Company</p><div className="mt-4 flex flex-col gap-3 text-sm text-white/65"><a href="#about">About us</a><a href="#submit">Submit property</a><a href="#contact">Contact</a></div></div><div><p className="footer-label">Contact</p><div className="mt-4 flex flex-col gap-3 text-sm text-white/65"><span>hello@rentandbuyhomes.com</span><span>WhatsApp enquiries</span><span>Island properties, thoughtfully found</span></div></div></div><div className="flex flex-col justify-between gap-4 pt-7 text-xs text-white/45 sm:flex-row"><span>© 2026 Rent &amp; Buy Homes. All rights reserved.</span><div className="flex gap-5"><a href="#contact">Privacy</a><a href="#contact">Terms</a><a href="#contact">Instagram</a></div></div></div></footer>
    </main>
  )
}
