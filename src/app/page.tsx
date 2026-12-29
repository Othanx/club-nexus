"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  Activity, ArrowUpRight, Bell, CalendarDays, Check, ChevronDown, Compass,
  FolderKanban, Handshake, LayoutDashboard, MapPin, Menu, MessageCircle,
  Search, Settings, ShieldCheck, SlidersHorizontal, Users, UsersRound,
  Building2, GraduationCap, X, 
} from "lucide-react";

type Club = { id: number; name: string; school: string; district: string; category: string; initials: string; accent: string; description: string };
type EventItem = { id: number; title: string; host: string; date: string; location: string; type: string; source: string; sourceLabel: string; image?: string; imageAlt?: string; imageCredit?: string };

const clubs: Club[] = [];
const events: EventItem[] = [
 {id:1,title:"STEIM Ignite – Eastern Cohort",host:"STEIM Academy Uganda",date:"5–9 Jan 2027",location:"Busoga College Mwiri, Eastern Region",type:"STEM",source:"https://steimacademyug.com/",sourceLabel:"Official STEIM details",image:"https://digitalpromise.org/wp-content/uploads/2025/11/Children-showcasing-their-bootcamp-innovations.jpg",imageAlt:"Ugandan learners presenting projects at a STEM bootcamp",imageCredit:"Archive photo: Digital Promise"},
 {id:2,title:"8th Elite Secondary School Sports Championship",host:"USSSA · MoES · ASSHU",date:"3–6 Feb 2027",location:"Janan Secondary School, Bombo Campus",type:"School sports",source:"https://usssaonline.com/usssa-announces-8th-elite-secondary-school-championship-for-february-2027/",sourceLabel:"USSSA announcement",image:"https://pbs.twimg.com/media/GTqVuCXXcAAznPx.jpg",imageAlt:"Ugandan school athletes displaying medals after a championship",imageCredit:"Archive photo: USSSA"},
 {id:3,title:"Robotics for Good Youth Challenge Uganda",host:"International Telecommunication Union (ITU) · Ministry of ICT",date:"2 Apr 2027",location:"National ICT Innovation Hub, Kampala",type:"Robotics",source:"https://aiforgood.itu.int/event/robotics-for-good-youth-challenge-uganda-2027/",sourceLabel:"ITU event and applications",image:"https://asist.ac.ug/media/ai-for-good/2.jpg",imageAlt:"Students demonstrating a robotics project at a STEM event",imageCredit:"Archive photo: ASIST"},
 {id:4,title:"World Scholar's Cup – Kampala Round",host:"World Scholar's Cup",date:"1–4 Apr 2027",location:"Acorns International School, Kampala",type:"Academic",source:"https://scholarscup.org/calendar/2027-kampala/",sourceLabel:"Official event calendar",image:"https://pbs.twimg.com/media/HFhvEcbXUAArbqF.jpg",imageAlt:"Students and teachers at the Kampala World Scholar's Cup round",imageCredit:"Photo: Acorns International School"},
 {id:5,title:"Uganda National Science Olympiad – 10th Anniversary Edition",host:"Science Olympiad Foundation Uganda",date:"2027 season · tournament date TBA",location:"Uganda · regional qualifiers and national tournament",type:"Science",source:"https://sofuganda.org/programmes/uganda-national-science-olympiad/",sourceLabel:"SOFU registration and programme",image:"https://pbs.twimg.com/media/FyuAV0kXoAA9Arz.jpg",imageAlt:"Ugandan students receiving awards at the National Science Olympiad",imageCredit:"Photo: Science Olympiad Foundation Uganda"},
 {id:6,title:"TIPAC Festival 2027",host:"Theatre Initiative for The Pearl of Africa Children",date:"23–25 Apr 2027",location:"Uganda National Cultural Centre, Kampala",type:"Arts & culture",source:"https://www.tipac.co.ug/apply",sourceLabel:"Official festival application",image:"https://www.tipac.co.ug/gallery/20250426_104341.jpg",imageAlt:"Young performers on stage at the TIPAC Children's Theatre Festival",imageCredit:"Photo: TIPAC"}
];

const nav = [
  ["Overview", LayoutDashboard], ["Discover clubs", Compass], ["My clubs", Users],
  ["Organisations", Building2], ["Events", CalendarDays], ["Projects", FolderKanban],
  ["Opportunities", GraduationCap], ["Nexus Connect", MessageCircle], ["Venues", MapPin], ["Administration", ShieldCheck],
] as const;

export default function Home() {
  const [active, setActive] = useState("Overview");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [connected, setConnected] = useState<number[]>([]);
  const [interested, setInterested] = useState<number[]>([]);
  const [mobileNav, setMobileNav] = useState(false);
  const [showEventForm, setShowEventForm] = useState(false);
  const [notice, setNotice] = useState("");

  const visibleClubs = useMemo(() => clubs.filter((club) => {
    const matchesCategory = category === "All" || club.category === category;
    const text = [club.name, club.school, club.district, club.category].join(" ").toLowerCase();
    return matchesCategory && text.includes(query.toLowerCase());
  }), [category, query]);

  const visibleEvents = events.filter((event) => [event.title, event.host, event.location, event.type].join(" ").toLowerCase().includes(query.toLowerCase()));

  function toggleConnection(id: number) {
    const exists = connected.includes(id);
    setConnected((current) => exists ? current.filter((item) => item !== id) : [...current, id]);
    setNotice(exists ? "Connection request withdrawn." : "Sign in to send a connection request once verified profiles are available.");
  }

  function toggleInterest(id: number) {
    const exists = interested.includes(id);
    setInterested((current) => exists ? current.filter((item) => item !== id) : [...current, id]);
    setNotice(exists ? "Event removed from this browser preview." : "Event saved in this browser preview only. Sign in and connect the database to sync your interests.");
  }

  return (
    <main className="min-h-screen md:flex">
      <aside className={`${mobileNav ? "mobile-glass-nav fixed inset-y-0 left-0 z-30 flex w-72" : "hidden"} w-64 shrink-0 border-r border-emerald-200/10 bg-gradient-to-b from-[#10251b]/70 via-[#0b120e]/90 to-[#080b0a]/95 p-5 md:sticky md:top-0 md:flex md:h-screen md:flex-col`}>
        <div className="mb-10 flex items-center gap-3">
          <div className="grid h-12 w-[76px] shrink-0 place-items-center rounded-xl bg-[#31583d] p-2 shadow-sm"><img src="/club-nexus-logo.svg" alt="Club Nexus" className="h-10 w-full object-contain" /></div>
          <div><div className="font-bold tracking-wide">CLUB NEXUS</div><div className="text-xs text-zinc-500">The school club network</div></div>
          <button className="ml-auto text-zinc-500 md:hidden" onClick={() => setMobileNav(false)} aria-label="Close menu"><X size={18}/></button>
        </div>
        <div className="mb-3 text-[10px] font-bold uppercase tracking-[.2em] text-zinc-600">Workspace</div>
        <nav className="space-y-1">
          {nav.map(([label, Icon]) => { const href = label === "Discover clubs" || label === "My clubs" ? "/clubs" : label === "Events" ? "/events" : label === "Nexus Connect" ? "/people" : label === "Venues" ? "/venues" : label === "Administration" ? "/admin" : null; const cls = `flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition ${active === label ? "bg-emerald-500/15 text-emerald-300" : "text-zinc-400 hover:bg-white/5 hover:text-white"}`; return href ? <Link key={label} href={href} className={cls}><Icon size={17}/>{label}{label === "Nexus Connect" && <span className="ml-auto rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-300">New</span>}</Link> : <button key={label} onClick={() => { setActive(label); setMobileNav(false); }} className={cls}><Icon size={17}/>{label}</button>; })}
        </nav>
        <div className="mt-auto rounded-2xl border border-white/10 bg-white/[.03] p-4">
          <ShieldCheck className="mb-2 text-emerald-400" size={20}/>
          <div className="text-sm font-semibold">Verified community</div>
          <p className="mt-1 text-xs leading-5 text-zinc-500">Independent organisations, schools and club leaders are reviewed before receiving verified status.</p>
        </div>
        <button onClick={() => { setActive("Settings"); setNotice("Account settings will be available after sign-in."); }} className="mt-4 flex items-center gap-3 px-3 py-2 text-sm text-zinc-500"><Settings size={17}/> Settings</button>
      </aside>

      {mobileNav && <button aria-label="Close navigation overlay" onClick={() => setMobileNav(false)} className="fixed inset-0 z-20 bg-black/60 md:hidden"/>}

      <section className="min-w-0 flex-1">
        <header className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[linear-gradient(110deg,rgba(8,11,10,.94),rgba(16,37,27,.82),rgba(8,11,10,.90))] px-3 py-3 backdrop-blur-2xl sm:px-4 md:flex-nowrap md:px-9 md:py-4">
          <div className="flex items-center gap-2 md:hidden"><button onClick={() => setMobileNav(true)} aria-label="Open menu" className="text-zinc-300"><Menu size={20}/></button><span className="grid h-10 w-12 place-items-center rounded-lg bg-[#31583d] p-1"><img src="/club-nexus-logo.svg" alt="Club Nexus" className="h-8 w-full object-contain" /></span><b>CLUB NEXUS</b></div>
          <label className="order-3 flex w-full min-w-0 items-center gap-3 rounded-xl border border-white/10 bg-white/[.055] px-3 py-3 backdrop-blur-xl sm:order-none sm:flex-1 sm:px-4 md:max-w-xl"><Search size={17} className="shrink-0 text-zinc-500"/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search clubs, schools, events and districts..." className="w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-600"/></label>
          <div className="flex shrink-0 items-center gap-2"><Link href="/login" className="hidden rounded-lg border border-white/10 px-3 py-2 text-xs text-zinc-300 hover:bg-white/5 sm:inline-flex">Sign in</Link><Link href="/register" className="hidden rounded-lg bg-emerald-500 px-3 py-2 text-xs font-semibold text-black hover:bg-emerald-400 sm:inline-flex">Join Nexus</Link><button aria-label="Notifications" onClick={() => setNotice("Notifications will appear here when you sign in.")} className="text-zinc-400 hover:text-white"><Bell size={19}/></button><div className="grid h-9 w-9 place-items-center rounded-full border border-emerald-400/30 bg-emerald-500/10 text-xs font-bold text-emerald-300">CN</div></div>
        </header>

        <div className="mx-auto max-w-7xl px-3 py-5 sm:px-4 md:px-9 md:py-8">
          {notice && <div role="status" className="mb-5 flex items-start justify-between gap-3 rounded-lg border border-emerald-400/20 bg-emerald-400/[.06] px-4 py-3 text-xs leading-5 text-emerald-100/80"><span>{notice}</span><button onClick={() => setNotice("")} aria-label="Dismiss notice" className="text-emerald-200/60 hover:text-emerald-100"><X size={15}/></button></div>}
          <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div><div className="mb-2 text-xs font-semibold uppercase tracking-[.22em] text-emerald-400">Your national club network</div><h1 className="text-3xl font-semibold tracking-tight md:text-4xl">{active === "Overview" ? "Discover what’s happening." : active}</h1><p className="mt-2 max-w-xl text-sm text-zinc-500">Meet clubs, connect with student leaders and find opportunities to make things happen across Uganda.</p></div>
            <button onClick={() => setActive("Discover clubs")} className="flex w-fit items-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-black hover:bg-emerald-400">Explore network <ArrowUpRight size={16}/></button>
          </div>

          {(active === "Overview" || active === "Discover clubs" || active === "My clubs" || active === "Nexus Connect") && <>
            <div className="mb-9 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
              <div className="relative overflow-hidden rounded-2xl border border-emerald-300/15 bg-[#10251b] p-5 sm:p-7 md:p-9">
                <div className="absolute inset-y-0 right-0 hidden w-1/3 border-l border-white/[.06] bg-white/[.015] md:block"><div className="absolute bottom-7 right-7 text-right"><div className="text-[10px] font-semibold uppercase tracking-[.22em] text-emerald-300/70">One network</div><div className="mt-2 text-5xl font-light tracking-[-.08em] text-white/10">UG.</div></div></div>
                <img src="https://asist.ac.ug/media/championship-2024/1.jpg" alt="Students presenting a robotics project at a Ugandan STEM championship" className="absolute inset-y-0 right-0 hidden h-full w-[43%] object-cover opacity-55 md:block"/><div className="absolute inset-y-0 right-0 hidden w-[48%] bg-gradient-to-l from-transparent via-[#10251b]/35 to-[#10251b] md:block"/><div className="relative max-w-xl"><span className="rounded-full border border-emerald-300/20 bg-black/20 px-3 py-1 text-xs text-emerald-200">THE NEXUS NETWORK</span><h2 className="mt-5 text-3xl font-semibold leading-tight md:text-4xl">Great ideas grow<br/>when clubs connect.</h2><p className="mt-3 max-w-md text-sm leading-6 text-emerald-50/60">Find collaborators across Uganda, discover events and turn shared ideas into real projects.</p><button onClick={() => setActive("Discover clubs")} className="mt-6 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-black hover:bg-emerald-100">Discover clubs</button></div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#101713] p-5 sm:p-6">
                <div className="flex items-center justify-between"><div className="text-sm font-semibold">Your network</div><Activity size={17} className="text-emerald-400"/></div>
                <div className="mt-6 space-y-5">{[["Connect","Discover verified club leaders across Uganda."],["Collaborate","Build projects with clubs at other schools."],["Participate","Find events and opportunities nationwide."]].map(([a,b])=><div key={a} className="flex gap-3"><div className="mt-1 h-2 w-2 rounded-full bg-emerald-400"/><div><div className="text-sm font-medium">{a}</div><div className="mt-1 text-xs leading-5 text-zinc-500">{b}</div></div></div>)}</div>
              </div>
            </div>

            <div className="mb-4 flex flex-wrap items-end justify-between gap-3"><div><h2 className="text-xl font-semibold">{active === "My clubs" ? "Your clubs" : active === "Nexus Connect" ? "Find club collaborators" : "Featured clubs"}</h2><p className="mt-1 text-xs text-zinc-500">Only verified school and club listings will appear here.</p></div><div className="flex items-center gap-2 text-xs text-zinc-500"><SlidersHorizontal size={14}/>{visibleClubs.length} verified listings</div></div>
            <div className="mb-5 flex flex-wrap gap-2">{["All","STEM","Environment","Leadership","Business","Community"].map((item) => <button key={item} onClick={() => setCategory(item)} className={`rounded-full border px-3 py-2 text-xs transition ${category === item ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-300" : "border-white/10 text-zinc-400 hover:border-white/25"}`}>{item}</button>)}</div>
            <div className="-mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-4 [scrollbar-width:thin] [scrollbar-color:#245b40_transparent]">
              {visibleClubs.map((club) => <article key={club.id} className="w-[min(82vw,310px)] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/10 bg-white/[.045] backdrop-blur-2xl transition hover:-translate-y-0.5 hover:border-emerald-400/25 sm:w-[300px] xl:w-[calc((100%-2rem)/3)]">
                <div className={`relative flex h-36 items-end overflow-hidden bg-gradient-to-br ${club.accent} p-5`}><div className="absolute -right-3 -top-8 h-32 w-32 rounded-full border border-white/10 bg-white/[.04]"/><div className="absolute right-10 top-8 h-16 w-16 rounded-2xl border border-white/10 bg-white/[.04] rotate-12"/><div className="relative grid h-12 w-12 place-items-center rounded-xl border border-white/15 bg-black/20 text-lg font-bold">{club.initials}</div><span className="relative ml-auto rounded-full border border-white/15 bg-black/20 px-2 py-1 text-[10px] text-white/80">{club.category}</span></div>
                <div className="p-5"><h3 className="font-semibold">{club.name}</h3><p className="mt-1 text-xs text-zinc-500">{club.school} · {club.district}</p><p className="mt-3 min-h-10 text-xs leading-5 text-zinc-400">{club.description}</p><div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4"><span className="text-xs text-zinc-500">Preview listing · unverified</span><button onClick={() => toggleConnection(club.id)} className={`rounded-lg px-3 py-2 text-xs font-semibold ${connected.includes(club.id) ? "border border-emerald-400/30 bg-emerald-500/10 text-emerald-300" : "bg-emerald-500 text-black hover:bg-emerald-400"}`}>{connected.includes(club.id) ? "Requested" : "Connect"}</button></div></div>
              </article>)}
            </div>
            {visibleClubs.length === 0 && <div className="rounded-2xl border border-dashed border-white/15 p-10 text-center text-sm text-zinc-500">No verified club listings are published yet. Club profiles will appear after school verification.</div>}
          </>}

          {(active === "Overview" || active === "Events") && <section className="mt-12">
            <div className="mb-4 flex items-end justify-between gap-3"><div><h2 className="text-xl font-semibold">Upcoming events</h2><p className="mt-1 text-xs text-zinc-500">Events listed here are independently organised. See the organiser's source before registering.</p></div><button onClick={() => setShowEventForm(true)} className="rounded-lg border border-white/10 px-3 py-2 text-xs text-zinc-300 hover:bg-white/5">Suggest an event +</button></div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{visibleEvents.map((event) => <article key={event.id} className="overflow-hidden rounded-2xl border border-white/10 bg-[#101713] p-4 sm:p-5">{event.image && <div className="event-photo mb-4 h-36 overflow-hidden rounded-xl bg-white/5"><img src={event.image} alt={event.imageAlt||event.title} loading="lazy" className="h-full w-full object-cover"/></div>}<div className="mb-4 flex items-center justify-between"><span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] text-emerald-300">{event.type}</span><CalendarDays size={17} className="text-emerald-400"/></div><h3 className="font-semibold">{event.title}</h3><p className="mt-2 text-xs text-zinc-500">{event.host}</p><div className="mt-4 space-y-2 text-xs text-zinc-400"><div className="flex items-center gap-2"><CalendarDays size={14}/>{event.date}</div><div className="flex items-center gap-2"><MapPin size={14}/>{event.location}</div></div>{event.imageCredit&&<p className="mt-2 text-[9px] text-zinc-600">{event.imageCredit}</p>}<a href={event.source} target="_blank" rel="noreferrer" className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-emerald-500/30 px-3 py-2.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/10">View organiser details <ArrowUpRight size={14}/></a><button onClick={() => toggleInterest(event.id)} className={`mt-2 flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-xs font-semibold ${interested.includes(event.id) ? "border border-emerald-400/30 bg-emerald-500/10 text-emerald-300" : "bg-white/5 text-white hover:bg-white/10"}`}>{interested.includes(event.id) ? <><Check size={14}/> Saved in preview</> : "Save for later"}</button></article>)}</div>
            {visibleEvents.length === 0 && <p className="rounded-xl border border-white/10 p-6 text-sm text-zinc-500">No verified upcoming events are currently published on the dashboard. Visit the events directory for sourced listings.</p>}
          </section>}

          {(active === "Projects" || active === "Opportunities" || active === "Organisations" || active === "Settings") && <section className="mt-8 rounded-2xl border border-white/10 bg-[#101713] p-7"><div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400"><Handshake size={21}/></div><h2 className="text-lg font-semibold">{active} workspace</h2><p className="mt-2 max-w-xl text-sm leading-6 text-zinc-500">This section is scaffolded for the next build stage. It will become available when verified accounts, school approvals and database storage are configured.</p><button onClick={() => setNotice(`${active} has been added to the planned build queue.`)} className="mt-5 rounded-lg border border-white/10 px-4 py-2.5 text-xs text-zinc-200 hover:bg-white/5">Add to build queue</button></section>}


          {(active === "Overview" || active === "Events") && <section className="mt-12">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3"><div><div className="text-[10px] font-semibold uppercase tracking-[.2em] text-emerald-500">From the archive</div><h2 className="mt-1 text-2xl font-semibold tracking-tight">The moments you might have missed.</h2><p className="mt-1 text-sm text-zinc-500">A look back at school competitions, showcases and community events. Photos are credited to their publishers.</p></div><Link href="/events" className="text-xs font-semibold text-emerald-600 hover:underline">Explore event archive <ArrowUpRight size={13} className="inline"/></Link></div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {[
                {title:"Uganda National STEM & Robotics Championship 2026",host:"ASIST",date:"6–7 Nov 2026",place:"UMA Multipurpose Hall, Kampala",image:"https://asist.ac.ug/media/championship-2025/3.jpg",credit:"Photo: ASIST · 2025 championship archive",url:"https://asist.ac.ug/events/national-championship-2026"},
                {title:"El Classico Open Chess Championship",host:"Uganda Chess Federation",date:"12 Dec 2026",place:"Uganda · venue listed as TBA",image:"https://ugandachessfederation.com/wp-content/uploads/2025/05/WhatsApp-Image-2025-05-08-at-01.49.13_bad1cb7a-1024x682.jpg",credit:"Photo: Uganda Chess Federation · 2025 archive",url:"https://ucf.ug/events/"},
                {title:"Prestige Cup Rapid 2026",host:"Uganda Chess Federation event calendar",date:"28 Nov 2026",place:"Emmanuel College, Kazo",image:"https://newvision-media.s3.amazonaws.com/cms/dcd0e250-b7ca-4f2a-9fc1-a045176840e9.jpg",credit:"Archive photo: New Vision · Wampewo Open",url:"https://ucf.ug/events/"},
                {title:"TIPAC Children's Theatre Festival 2025",host:"TIPAC",date:"26 Apr 2025",place:"Uganda National Cultural Centre",image:"https://www.tipac.co.ug/gallery/20250426_104341.jpg",credit:"Photo: TIPAC · 2025 festival archive",url:"https://www.tipac.co.ug/apply"},
                {title:"Uganda National Schools Chess Championship",host:"Uganda Chess Federation",date:"May 2025",place:"Uganda",image:"https://ugandachessfederation.com/wp-content/uploads/2025/05/WhatsApp-Image-2025-05-05-at-20.06.15_8e9ed734-1024x682.jpg",credit:"Photo: Uganda Chess Federation · 2025 archive",url:"https://ucf.ug/events/"},
                {title:"Student innovation showcase",host:"Ugandan STEM community",date:"Archive feature",place:"Uganda",image:"https://digitalpromise.org/wp-content/uploads/2025/11/Children-showcasing-their-bootcamp-innovations.jpg",credit:"Archive image: Digital Promise",url:"https://digitalpromise.org/"},{title:"Father Grimes National Schools Chess Championship 2026",host:"Uganda Chess Federation",date:"5–7 May 2026",place:"Ntare School, Mbarara",image:"https://ugandachessfederation.com/wp-content/uploads/2025/05/WhatsApp-Image-2025-05-05-at-20.06.15_8e9ed734-1024x682.jpg",credit:"Photo: Uganda Chess Federation · championship archive",url:"https://ucf.ug/blog/eastern-uganda-region-chess-championship-2026-ends-in-style-as-im-emojong-and-wcm-asaba-crowned-champions/"},
                {title:"Robotics for Good Youth Challenge",host:"Creative Child Foundation / ITU",date:"2025–2026 archive",place:"Uganda",image:"https://asist.ac.ug/media/ai-for-good/2.jpg",credit:"Archive image: ASIST",url:"https://creativechildf.org/media/"},
                {title:"Uganda schools chess and club activities",host:"Uganda Chess Federation",date:"2026 archive",place:"Eastern Uganda",image:"https://ugandachessfederation.com/wp-content/uploads/2025/05/WhatsApp-Image-2025-05-08-at-01.49.13_bad1cb7a-1024x682.jpg",credit:"Photo: Uganda Chess Federation",url:"https://ucf.ug/blog/dove-junior-chess-championship-2026/"},
                {title:"Student innovation and robotics workshop",host:"National ICT Innovation Hub",date:"2025 archive",place:"Uganda",image:"https://digitalpromise.org/wp-content/uploads/2025/11/Children-showcasing-their-bootcamp-innovations.jpg",credit:"Archive photo: Digital Promise",url:"https://innovationhub.ug/"}
              ].map((item) => <article key={item.title} className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[.04] transition hover:-translate-y-1 hover:shadow-xl">
                <a href={item.url} target="_blank" rel="noreferrer" className="block"><div className="event-photo relative h-48 overflow-hidden bg-emerald-900/10"><img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"/><span className="absolute left-3 top-3 rounded-full bg-black/65 px-3 py-1 text-[10px] font-semibold text-white backdrop-blur">PAST EVENT</span></div><div className="p-4"><div className="text-[10px] font-semibold uppercase tracking-wider text-emerald-500">{item.host}</div><h3 className="mt-2 font-semibold leading-snug">{item.title}</h3><p className="mt-2 text-xs text-zinc-500">{item.date} · {item.place}</p><p className="mt-3 text-[10px] text-zinc-500">{item.credit}</p><div className="mt-4 flex items-center gap-2 text-xs font-semibold text-emerald-600">View event source <ArrowUpRight size={14}/></div></div></a>
              </article>)}
            </div>
          </section>}

          <footer className="mt-12 border-t border-white/10 py-6 text-xs text-zinc-600">Club Nexus · Connecting Clubs. Empowering Communities. Creating Opportunities.</footer>
        </div>
      </section>

      {showEventForm && <div className="fixed inset-0 z-40 grid place-items-center bg-black/70 p-4" role="dialog" aria-modal="true" aria-labelledby="event-dialog-title"><div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#111512] p-6 shadow-2xl"><div className="flex items-center justify-between"><h2 id="event-dialog-title" className="text-lg font-semibold">Suggest an event</h2><button onClick={() => setShowEventForm(false)} aria-label="Close dialog" className="text-zinc-500 hover:text-white"><X size={18}/></button></div><p className="mt-2 text-xs leading-5 text-zinc-500">This preview form does not publish events. Live submissions will require an authenticated organiser and school approval.</p><form className="mt-5 space-y-3" onSubmit={(event) => { event.preventDefault(); setShowEventForm(false); setNotice("Event submissions will open to verified organisers after the database is connected."); }}><input required minLength={3} placeholder="Event name" className="w-full rounded-lg border border-white/10 bg-black/20 px-3 py-3 text-sm outline-none focus:border-emerald-400/50"/><input required placeholder="Host school or organisation" className="w-full rounded-lg border border-white/10 bg-black/20 px-3 py-3 text-sm outline-none focus:border-emerald-400/50"/><input required placeholder="Proposed date" className="w-full rounded-lg border border-white/10 bg-black/20 px-3 py-3 text-sm outline-none focus:border-emerald-400/50"/><div className="flex justify-end gap-2 pt-2"><button type="button" onClick={() => setShowEventForm(false)} className="rounded-lg px-4 py-2 text-xs text-zinc-400">Cancel</button><button type="submit" className="rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-black">Submit suggestion</button></div></form></div></div>}
    </main>
  );
}
