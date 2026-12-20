"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, Search, ShieldCheck, UserPlus, UsersRound } from "lucide-react";

const profiles=[
 {id:1,name:"Amina K.",role:"Club President · STEM",school:"Demo School · Wakiso",focus:"Robotics and science projects",initials:"AK",color:"bg-emerald-800"},
 {id:2,name:"Daniel M.",role:"Club President · Debate",school:"Demo School · Mbarara",focus:"Debate and public speaking",initials:"DM",color:"bg-blue-800"},
 {id:3,name:"Joan N.",role:"Club President · Environment",school:"Demo School · Kampala",focus:"Conservation and climate action",initials:"JN",color:"bg-violet-800"},
 {id:4,name:"Brian T.",role:"Club President · Entrepreneurship",school:"Demo School · Mukono",focus:"Student enterprise and design",initials:"BT",color:"bg-amber-800"}
];

export default function PeoplePage(){
 const [query,setQuery]=useState(""); const [sent,setSent]=useState<number[]>([]);
 const filtered=useMemo(()=>profiles.filter(p=>[p.name,p.role,p.school,p.focus].join(" ").toLowerCase().includes(query.toLowerCase())),[query]);
 return <main className="min-h-screen bg-[#080a09] px-4 py-8 text-white sm:px-8"><div className="mx-auto max-w-6xl"><Link href="/" className="inline-flex items-center gap-2 text-xs text-zinc-500 hover:text-white"><ArrowLeft size={14}/> Dashboard</Link>
  <div className="mt-8"><div className="text-xs font-semibold uppercase tracking-[.22em] text-emerald-400">Nexus Connect</div><h1 className="mt-2 text-4xl font-semibold">Meet the people behind the clubs.</h1><p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-500">Discover student leaders by interest and school community. Connection requests are a preview until verified accounts and moderation are enabled.</p></div>
  <div className="mt-7 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[.04] px-4 py-3"><Search size={16} className="text-zinc-500"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by name, school, role or interest" className="w-full bg-transparent text-sm outline-none"/></div>
  <div className="mt-6 flex items-center gap-2 rounded-xl border border-emerald-400/15 bg-emerald-500/[.06] p-4 text-xs leading-5 text-emerald-100/70"><ShieldCheck size={17} className="shrink-0 text-emerald-400"/> Only verified school leaders should appear in the live directory. Student profiles and messaging must follow school-approved safeguarding rules.</div>
  <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{filtered.map(p=><article key={p.id} className="rounded-2xl border border-white/10 bg-[#111512] p-5"><div className="flex items-center gap-3"><div className={`grid h-12 w-12 place-items-center rounded-full text-sm font-bold ${p.color}`}>{p.initials}</div><div><h2 className="font-semibold">{p.name}</h2><div className="text-[10px] text-amber-300">DEMO PROFILE · NOT VERIFIED</div></div></div><div className="mt-5 text-xs font-medium text-emerald-300">{p.role}</div><p className="mt-2 text-xs text-zinc-500">{p.school}</p><p className="mt-3 min-h-10 text-xs leading-5 text-zinc-400">{p.focus}</p><button onClick={()=>setSent(v=>v.includes(p.id)?v.filter(x=>x!==p.id):[...v,p.id])} className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 py-2.5 text-xs font-semibold text-black">{sent.includes(p.id)?"Request withdrawn":"Send connection request"} <UserPlus size={14}/></button></article>)}</div>
  {filtered.length===0&&<p className="mt-8 text-center text-sm text-zinc-500">No demo profiles match that search.</p>}
  <p className="mt-8 text-[10px] text-zinc-600">These are fictional sample profiles, not real students. The live directory must be populated only after school verification and user consent.</p>
 </div></main>;
}
