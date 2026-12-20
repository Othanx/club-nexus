"use client";

import { useMemo, useState } from "react";
import {
  Activity, Bell, CalendarDays, Check, ChevronDown, Compass, Home,
  MapPin, Menu, Music2, Search, Settings, ShieldCheck, SlidersHorizontal,
  Users, UsersRound, Building2, GraduationCap, X, ArrowUpRight, Ticket,
  MessageCircle, Handshake, Bookmark
} from "lucide-react";

type Club = { id:number; name:string; school:string; district:string; category:string; members:number; image:string; tag:string; description:string };
type EventItem = { id:number; title:string; host:string; date:string; location:string; type:string; image:string; time:string };

const clubs:Club[] = [
  {id:1,name:"Nova Science Club",school:"St. Mary's College Kisubi",district:"Wakiso",category:"STEM",members:84,tag:"Minimal",image:"https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=85",description:"Student-led science, discovery and innovation."},
  {id:2,name:"Echo Debate Society",school:"Ntare School",district:"Mbarara",category:"Leadership",members:65,tag:"House",image:"https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=900&q=85",description:"Ideas, public speaking and confident young leaders."},
  {id:3,name:"Liam Rivers Eco Club",school:"Gulu High School",district:"Gulu",category:"Environment",members:58,tag:"Techno",image:"https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=85",description:"Young people taking action for the environment."},
  {id:4,name:"The Neon Robotics Lab",school:"Mengo Senior School",district:"Kampala",category:"STEM",members:49,tag:"Techno",image:"https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=900&q=85",description:"Robotics, coding and hands-on technology."},
];

const events:EventItem[] = [
  {id:1,title:"Midnight Ideas Forum",host:"STEM Network Uganda",date:"18 Jan 2027",location:"Kampala",type:"Innovation",image:"https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=180&q=80",time:"09:00 AM"},
  {id:2,title:"Inter-School Debate Night",host:"Uganda Schools Debate",date:"24 Jan 2027",location:"Wakiso",type:"Leadership",image:"https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=180&q=80",time:"02:00 PM"},
  {id:3,title:"Acoustic Stories & Arts",host:"Creative Schools Network",date:"02 Feb 2027",location:"Entebbe",type:"Arts",image:"https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=180&q=80",time:"10:30 AM"},
  {id:4,title:"City Lights Green Festival",host:"Green Schools Uganda",date:"06 Feb 2027",location:"Mbarara",type:"Environment",image:"https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=180&q=80",time:"08:30 AM"},
];

const categories = [{name:"Minimal",category:"STEM",count:"25 Live Clubs"},{name:"House",category:"Leadership",count:"45 Live Clubs"},{name:"Techno",category:"Environment",count:"60 Live Clubs"}];
const venues = [
  {name:"Pulse Room",place:"Kampala",type:"School hub",image:"https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=500&q=80"},
  {name:"Neon Vault",place:"Wakiso",type:"Innovation space",image:"https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=500&q=80"},
  {name:"Echo Chamber",place:"Mbarara",type:"Debate venue",image:"https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=500&q=80"},
  {name:"Sublevel",place:"Entebbe",type:"Creative hub",image:"https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=500&q=80"},
  {name:"Block Frequency",place:"Gulu",type:"Club centre",image:"https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=500&q=80"},
  {name:"Signal Club",place:"Mukono",type:"Partner school",image:"https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=500&q=80"},
];

const nav = [{label:"Overview",Icon:Home},{label:"Discover clubs",Icon:Compass},{label:"My clubs",Icon:Users},{label:"Events",Icon:CalendarDays},{label:"Organisations",Icon:Building2},{label:"Nexus Connect",Icon:MessageCircle}];

export default function HomePage(){
  const [active,setActive]=useState("Overview");
  const [query,setQuery]=useState("");
  const [category,setCategory]=useState("All");
  const [connected,setConnected]=useState<number[]>([]);
  const [interested,setInterested]=useState<number[]>([]);
  const [mobileNav,setMobileNav]=useState(false);
  const [notice,setNotice]=useState("Preview mode · sample clubs, people and events are shown.");
  const [showFilters,setShowFilters]=useState(false);

  const visibleClubs=useMemo(()=>clubs.filter(c=>(category==="All"||c.category===category)&&[c.name,c.school,c.district,c.category].join(" ").toLowerCase().includes(query.toLowerCase())),[category,query]);
  const visibleEvents=events.filter(e=>[e.title,e.host,e.location,e.type].join(" ").toLowerCase().includes(query.toLowerCase()));
  const toggleConnection=(id:number)=>{const exists=connected.includes(id);setConnected(old=>exists?old.filter(x=>x!==id):[...old,id]);setNotice(exists?"Connection request withdrawn in this preview.":"Connection request created in this preview. Sign-in and server storage are not enabled yet.");};
  const toggleInterest=(id:number)=>{const exists=interested.includes(id);setInterested(old=>exists?old.filter(x=>x!==id):[...old,id]);setNotice(exists?"Removed from your interested events.":"Added to your interested events in this preview.");};

  return <main className="min-h-screen bg-[#e9e9e9] p-0 text-white md:p-4">
    <div className="relative mx-auto flex min-h-[calc(100vh-2rem)] max-w-[1600px] overflow-hidden rounded-none bg-black shadow-2xl md:rounded-[30px]">
      <aside className={`${mobileNav?"fixed inset-y-0 left-0 z-40 flex":"hidden"} w-[76px] shrink-0 flex-col items-center bg-black py-5 md:sticky md:top-0 md:flex md:min-h-screen`}>
        <div className="mb-8 grid h-10 w-10 place-items-center rounded-full border-2 border-white/90 text-white"><MapPin size={22}/></div>
        <nav className="flex flex-col items-center gap-5">
          {nav.map(({label,Icon})=><button key={label} title={label} onClick={()=>{setActive(label);setMobileNav(false);}} className={`grid h-9 w-9 place-items-center rounded-xl transition ${active===label?"bg-white/10 text-emerald-400":"text-zinc-500 hover:bg-white/10 hover:text-white"}`}><Icon size={18}/></button>)}
        </nav>
        <div className="mt-auto flex flex-col gap-3"><button title="Safety and verification" onClick={()=>setNotice("Verified school and leadership checks will be enabled before public launch.")} className="grid h-9 w-9 place-items-center rounded-full bg-white/15 text-zinc-300"><ShieldCheck size={17}/></button><button title="Settings" onClick={()=>setActive("Settings")} className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 text-zinc-300"><Settings size={17}/></button></div>
        <button onClick={()=>setMobileNav(false)} aria-label="Close navigation" className="mt-3 text-zinc-500 md:hidden"><X size={18}/></button>
      </aside>

      <section className="min-w-0 flex-1 px-4 pb-5 pt-4 sm:px-6 md:px-6 lg:px-8">
        <header className="mb-6 flex items-center gap-3">
          <button onClick={()=>setMobileNav(true)} className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/10 text-white md:hidden" aria-label="Open navigation"><Menu size={18}/></button>
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl bg-[#292929] px-4 py-2.5">
            <Search size={15} className="shrink-0 text-zinc-400"/>
            <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search clubs, schools, events..." className="min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-zinc-400"/>
            <div className="hidden items-center gap-2 lg:flex">{["Minimal","House","Techno"].map((tag,i)=><button key={tag} onClick={()=>setCategory(i===0?"STEM":i===1?"Leadership":"Environment")} className="rounded-full bg-[#078f51] px-3 py-1 text-[10px] font-semibold text-white">{tag}</button>)}</div>
            <button onClick={()=>setShowFilters(v=>!v)} className="ml-1 flex items-center gap-1 text-[10px] text-zinc-300">Filters <SlidersHorizontal size={12}/></button>
          </div>
          <div className="hidden shrink-0 items-center gap-3 sm:flex"><button onClick={()=>setNotice("Your saved club and event list is empty in this preview.")} aria-label="Saved items" className="text-zinc-300"><Bookmark size={16}/></button><button onClick={()=>setActive("Settings")} aria-label="Settings" className="text-zinc-300"><Settings size={16}/></button><button onClick={()=>setNotice("You have no new notifications in this preview.")} aria-label="Notifications" className="text-zinc-300"><Bell size={16}/></button><button onClick={()=>setNotice("Profile and sign-in will be enabled in a later build.")} className="flex items-center gap-2 rounded-full bg-[#242424] py-1 pl-2 pr-1"><ChevronDown size={12}/><span className="grid h-7 w-7 place-items-center rounded-full bg-emerald-700 text-[10px] font-bold">CN</span></button></div>
        </header>
        {showFilters&&<div className="mb-4 flex flex-wrap gap-2 rounded-xl bg-[#171717] p-3">{["All","STEM","Leadership","Environment","Business","Community"].map(x=><button key={x} onClick={()=>{setCategory(x);setShowFilters(false);}} className={`rounded-full px-3 py-1.5 text-[10px] ${category===x?"bg-emerald-600 text-white":"bg-white/10 text-zinc-300"}`}>{x}</button>)}</div>}
        <div className="mb-3 flex items-center justify-between"><div className="text-[11px] text-zinc-500">{active==="Overview"?"DISCOVER YOUR SCHOOL CLUB NETWORK":active.toUpperCase()}</div><div className="hidden text-[10px] text-zinc-500 sm:block">UGANDA · COMMUNITY DISCOVERY</div></div>
        <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_190px]">
          <div className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-4">
            {visibleClubs.slice(0,4).map(club=><article key={club.id} className="group relative h-[190px] overflow-hidden rounded-2xl border border-white/10 bg-[#151515] sm:h-[220px]">
              <div className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-105" style={{backgroundImage:`linear-gradient(0deg,rgba(0,0,0,.94),rgba(0,0,0,.08) 78%),url("${club.image}")`}}/>
              <div className="relative flex h-full flex-col p-3"><span className="w-fit rounded-full bg-[#078f51] px-2.5 py-1 text-[9px] font-semibold">{club.tag}</span><div className="mt-auto"><h2 className="line-clamp-2 text-xs font-semibold sm:text-sm">{club.name}</h2><p className="mt-1 truncate text-[9px] text-white/60">{club.school}</p><div className="mt-2 flex items-center justify-between gap-1 text-[9px] text-white/75"><span>{club.members} Club Members</span><button onClick={()=>toggleConnection(club.id)} className="rounded-full bg-white/15 px-2 py-1 hover:bg-emerald-600">{connected.includes(club.id)?"Sent":"Connect"}</button></div></div></div>
            </article>)}
          </div>
          <aside className="rounded-2xl bg-[#202020] p-4">
            <div className="mb-3 flex items-center justify-between"><h2 className="text-xs font-semibold">Friends Activity</h2><Activity size={14} className="text-emerald-400"/></div>
            <div className="space-y-3">{[["ES","Eva Star","joined a school event"],["AT","Alex Tech","connected with a club"],["TT","Trina Tella","shared a project update"],["FB","Fran Beck","is attending a forum"]].map(([initial,name,action],i)=><div key={name} className="flex items-center gap-2"><div className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[9px] font-bold ${["bg-violet-700","bg-teal-700","bg-rose-700","bg-amber-700"][i]}`}>{initial}</div><div className="min-w-0"><div className="truncate text-[10px] font-medium">{name}</div><div className="truncate text-[9px] text-zinc-500">{action}</div><div className="text-[8px] text-zinc-600">recently · sample activity</div></div></div>)}</div>
            <button onClick={()=>setActive("Nexus Connect")} className="mt-4 w-full rounded-lg bg-white/10 py-2 text-[9px] text-zinc-200 hover:bg-white/15">View network</button>
          </aside>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-[135px_minmax(0,1fr)_minmax(210px,.82fr)]">
          <section><h2 className="mb-3 text-xs font-semibold">Events by Genre</h2><div className="space-y-2">{categories.map((item,i)=><button key={item.name} onClick={()=>setCategory(item.category)} className={`block w-full rounded-xl px-3 py-3 text-left transition ${category===item.category?"bg-emerald-600":"bg-[#078b4d] hover:bg-emerald-600"}`}><div className="text-xs font-semibold">{item.name}</div><div className="mt-1 text-[9px] text-white/75">{item.count} · <span className="inline-block h-1 w-1 rounded-full bg-white/80 align-middle"/> {12+i*4} Nearby</div></button>)}</div><button onClick={()=>setCategory("All")} className="mt-2 text-[9px] text-zinc-500 hover:text-white">Clear filters</button></section>

          <section className="min-w-0"><div className="mb-3 flex items-center justify-between"><h2 className="text-xs font-semibold">Events of the month</h2><button onClick={()=>setActive("Events")} className="text-[9px] text-emerald-400">See all <ArrowUpRight size={10} className="inline"/></button></div><div className="space-y-1 rounded-2xl bg-[#202020] p-3">{visibleEvents.map(event=><article key={event.id} className="flex items-center gap-2 rounded-xl px-1 py-2 hover:bg-white/5"><img src={event.image} alt="" className="h-8 w-8 shrink-0 rounded-lg object-cover"/><div className="min-w-0 flex-1"><h3 className="truncate text-[10px] font-medium">{event.title}</h3><p className="mt-0.5 truncate text-[8px] text-zinc-500">{event.time} · {event.type}</p></div><div className="hidden items-center -space-x-1 sm:flex"><span className="grid h-5 w-5 place-items-center rounded-full border border-[#202020] bg-violet-700 text-[7px]">A</span><span className="grid h-5 w-5 place-items-center rounded-full border border-[#202020] bg-teal-700 text-[7px]">M</span><span className="grid h-5 w-5 place-items-center rounded-full border border-[#202020] bg-rose-700 text-[7px]">J</span></div><button onClick={()=>toggleInterest(event.id)} className={`flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-[8px] font-semibold ${interested.includes(event.id)?"bg-white/15 text-emerald-300":"bg-[#078f51] text-white"}`}>{interested.includes(event.id)?<><Check size={10}/> Saved</>:"Join"}</button></article>)}</div>{visibleEvents.length===0&&<p className="rounded-xl bg-[#202020] p-5 text-xs text-zinc-500">No events match your search.</p>}</section>

          <section><div className="mb-3 flex items-center justify-between"><h2 className="text-xs font-semibold">Best Venues</h2><button onClick={()=>setActive("Organisations")} className="text-[9px] text-zinc-500">Explore</button></div><div className="grid grid-cols-3 gap-2">{venues.map(v=><button key={v.name} onClick={()=>setNotice(`${v.name} is a sample community venue. Partner verification is not live yet.`)} className="group relative aspect-square overflow-hidden rounded-xl bg-[#202020] text-left"><img src={v.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-75 transition group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent"/><div className="absolute inset-x-2 bottom-2"><div className="truncate text-[9px] font-semibold">{v.name}</div><div className="mt-0.5 truncate text-[8px] text-white/65">{v.place} · {v.type}</div></div></button>)}</div></section>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4"><p className="text-[9px] text-zinc-600">{notice}</p><div className="flex items-center gap-2 text-[9px] text-zinc-600"><ShieldCheck size={12}/> School verification and student safety controls planned before launch</div></div>
      </section>
    </div>
  </main>;
}
