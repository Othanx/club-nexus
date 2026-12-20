"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { ArrowLeft, ArrowRight, UsersRound } from "lucide-react";

export default function RegisterPage(){
  const [role,setRole]=useState("CLUB_MEMBER");
  const [message,setMessage]=useState("");
  function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();setMessage("Registration is designed but not live yet. Connect an authentication provider and school-verification workflow before collecting student accounts.");}
  return <main className="flex min-h-screen items-center justify-center bg-[#080a09] px-4 py-10 text-white">
    <div className="grid w-full max-w-5xl overflow-hidden rounded-[28px] border border-white/10 bg-[#101511] shadow-2xl md:grid-cols-[.85fr_1.15fr]">
      <section className="hidden flex-col justify-between bg-[radial-gradient(circle_at_80%_20%,#17623c,transparent_45%),linear-gradient(145deg,#0d281b,#080a09)] p-10 md:flex">
        <Link href="/" className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-400 text-black"><UsersRound size={23}/></span><b className="tracking-[.16em]">CLUB NEXUS</b></Link>
        <div><div className="text-xs font-semibold uppercase tracking-[.22em] text-emerald-300">Join the network</div><h1 className="mt-4 text-4xl font-semibold leading-tight">Make connections that move ideas forward.</h1><p className="mt-4 text-sm leading-6 text-emerald-50/60">A trusted space for school clubs to discover, collaborate and create opportunities.</p></div>
        <p className="text-xs text-white/35">Uganda first · Built for school communities</p>
      </section>
      <section className="p-7 sm:p-10 md:p-12">
        <Link href="/" className="mb-7 inline-flex items-center gap-2 text-xs text-zinc-400 hover:text-white"><ArrowLeft size={14}/> Back</Link>
        <div className="mb-7 md:hidden"><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-400 text-black"><UsersRound size={21}/></span><b className="tracking-[.15em]">CLUB NEXUS</b></div></div>
        <div className="text-xs font-semibold uppercase tracking-[.2em] text-emerald-400">Get started</div><h2 className="mt-2 text-3xl font-semibold">Create your account</h2><p className="mt-2 text-sm text-zinc-500">Use your own account. Never share login details.</p>
        <form onSubmit={submit} className="mt-7 grid gap-4 sm:grid-cols-2">
          <label className="text-xs text-zinc-300 sm:col-span-2">Full name<input required minLength={2} maxLength={80} autoComplete="name" placeholder="Your name" className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm outline-none focus:border-emerald-400/50"/></label>
          <label className="text-xs text-zinc-300 sm:col-span-2">Email address<input required type="email" autoComplete="email" placeholder="you@school.org" className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm outline-none focus:border-emerald-400/50"/></label>
          <label className="text-xs text-zinc-300">School / organisation<input required maxLength={120} placeholder="Your school" className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm outline-none focus:border-emerald-400/50"/></label>
          <label className="text-xs text-zinc-300">Your role<select value={role} onChange={e=>setRole(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-[#151a16] px-4 py-3 text-sm outline-none"><option value="CLUB_MEMBER">Club member</option><option value="CLUB_PRESIDENT">Club president</option><option value="CLUB_PATRON">Club patron / teacher</option><option value="ORGANISATION_ADMIN">Organisation representative</option></select></label>
          <label className="text-xs text-zinc-300 sm:col-span-2">Create password<input required type="password" minLength={8} autoComplete="new-password" placeholder="At least 8 characters" className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm outline-none focus:border-emerald-400/50"/></label>
          <label className="flex items-start gap-2 text-[11px] leading-5 text-zinc-500 sm:col-span-2"><input type="checkbox" required className="mt-1 accent-emerald-500"/> I agree to follow the community guidelines and understand that school affiliation and role claims must be verified.</label>
          <button className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3.5 text-sm font-semibold text-black hover:bg-emerald-400 sm:col-span-2">Create account <ArrowRight size={16}/></button>
        </form>
        {message&&<p role="status" className="mt-4 rounded-xl border border-amber-400/20 bg-amber-400/10 p-3 text-xs leading-5 text-amber-100">{message}</p>}
        <p className="mt-7 text-center text-sm text-zinc-500">Already registered? <Link href="/login" className="font-semibold text-emerald-400">Sign in</Link></p>
        <p className="mt-6 text-[10px] leading-5 text-zinc-600">For student safety, public profiles will show only approved school and club information. Adult organisers must use verified organisation accounts and approved contact channels.</p>
      </section>
    </div>
  </main>;
}
