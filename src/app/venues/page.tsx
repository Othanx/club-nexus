"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Building2, CalendarDays, ClipboardList, ShieldCheck } from "lucide-react";

export default function VenuesPage(){
 const [submitted,setSubmitted]=useState(false);
 return <main className="min-h-screen bg-[#080a09] px-4 py-8 text-white sm:px-8">
  <div className="mx-auto max-w-5xl">
   <Link href="/" className="inline-flex items-center gap-2 text-xs text-zinc-500 hover:text-white"><ArrowLeft size={14}/> Dashboard</Link>
   <div className="mt-9 max-w-3xl"><div className="text-xs font-semibold uppercase tracking-[.22em] text-emerald-400">Nexus venues</div><h1 className="mt-2 text-4xl font-semibold">Find a place to bring people together.</h1><p className="mt-3 text-sm leading-6 text-zinc-400">Discover venues listed by their owners and request to host an independently organised event. Club Nexus facilitates the connection; the venue owner makes the booking decision.</p></div>
   <div className="mt-8 grid gap-4 md:grid-cols-3">
    {[["Venue discovery","Browse verified venue profiles, facilities, capacity and owner-published details.",Building2],["Hosting requests","Organisations can request a date and explain their event requirements.",ClipboardList],["Owner approval","A request is not a booking until the venue owner confirms it.",ShieldCheck]].map(([title,desc,Icon]:any)=><article key={title} className="rounded-2xl border border-white/10 bg-white/[.035] p-5"><Icon size={20} className="text-emerald-400"/><h2 className="mt-4 text-sm font-semibold">{title}</h2><p className="mt-2 text-xs leading-5 text-zinc-500">{desc}</p></article>)}
   </div>
   <section className="mt-8 rounded-2xl border border-dashed border-white/15 bg-white/[.02] p-7">
    <div className="flex items-center gap-3"><Building2 className="text-emerald-400"/><h2 className="text-lg font-semibold">Verified venue directory</h2></div>
    <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-500">No venue listings are published yet. We will only display venues after an owner or authorised organisation submits the details and the platform verifies them. We will not invent venue names, prices, availability or ratings.</p>
    <Link href="/register" className="mt-5 inline-flex rounded-lg bg-emerald-500 px-4 py-3 text-xs font-semibold text-black">Register an organisation</Link>
   </section>
   <section className="mt-8 rounded-2xl border border-white/10 bg-[#111512] p-6 sm:p-8">
    <div className="flex items-center gap-3"><CalendarDays className="text-emerald-400"/><div><h2 className="text-lg font-semibold">Request a venue</h2><p className="mt-1 text-xs text-zinc-500">For registered organisations. Requests will require an approved organisation account.</p></div></div>
    {submitted ? <div role="status" className="mt-6 rounded-xl border border-amber-400/20 bg-amber-400/10 p-4 text-sm text-amber-100">This is a design preview. Your request has not been sent or booked. Venue requests will be enabled after authentication and database setup.</div> :
    <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={e=>{e.preventDefault();setSubmitted(true);}}>
     <label className="text-xs text-zinc-300">Organisation name<input required placeholder="Registered organisation" className="mt-2 w-full rounded-lg border border-white/10 bg-black/20 px-3 py-3 text-sm outline-none focus:border-emerald-400/50"/></label>
     <label className="text-xs text-zinc-300">Contact email<input required type="email" placeholder="events@organisation.org" className="mt-2 w-full rounded-lg border border-white/10 bg-black/20 px-3 py-3 text-sm outline-none focus:border-emerald-400/50"/></label>
     <label className="text-xs text-zinc-300">Event name<input required placeholder="Name of your event" className="mt-2 w-full rounded-lg border border-white/10 bg-black/20 px-3 py-3 text-sm outline-none focus:border-emerald-400/50"/></label>
     <label className="text-xs text-zinc-300">Preferred venue<input required placeholder="Choose after viewing verified venues" className="mt-2 w-full rounded-lg border border-white/10 bg-black/20 px-3 py-3 text-sm outline-none focus:border-emerald-400/50"/></label>
     <label className="text-xs text-zinc-300">Preferred date<input required type="date" className="mt-2 w-full rounded-lg border border-white/10 bg-black/20 px-3 py-3 text-sm outline-none focus:border-emerald-400/50"/></label>
     <label className="text-xs text-zinc-300">Expected attendance<input required type="number" min="1" max="100000" placeholder="Estimated participants" className="mt-2 w-full rounded-lg border border-white/10 bg-black/20 px-3 py-3 text-sm outline-none focus:border-emerald-400/50"/></label>
     <label className="text-xs text-zinc-300 sm:col-span-2">Facilities / accessibility / setup requirements<textarea rows={3} placeholder="Tell the venue owner what your event needs" className="mt-2 w-full rounded-lg border border-white/10 bg-black/20 px-3 py-3 text-sm outline-none focus:border-emerald-400/50"/></label>
     <button className="rounded-lg bg-emerald-500 px-4 py-3 text-xs font-semibold text-black sm:col-span-2">Preview venue request</button>
    </form>}
   </section>
   <p className="mt-7 text-[10px] leading-5 text-zinc-600">Availability, costs and bookings must be confirmed directly with the venue owner. Submitting interest does not reserve a venue.</p>
  </div>
 </main>;
}
