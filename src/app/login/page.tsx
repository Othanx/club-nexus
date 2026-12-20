"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";

export default function LoginPage(){
  const router=useRouter();
  const [show,setShow]=useState(false);
  const [message,setMessage]=useState("");
  const [busy,setBusy]=useState(false);
  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();setBusy(true);setMessage("");
    const form=new FormData(e.currentTarget);
    try{
      const response=await fetch("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:form.get("email"),password:form.get("password")})});
      const result=await response.json();
      if(!response.ok) throw new Error(result.error||"Unable to sign in.");
      setMessage(result.message);router.push(result.next||"/account");router.refresh();
    }catch(error){setMessage(error instanceof Error?error.message:"Sign-in failed. Please try again.");}
    finally{setBusy(false);}
  }
  return <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_12%_5%,rgba(8,119,71,.42),transparent_42%),radial-gradient(ellipse_at_88%_78%,rgba(36,201,135,.17),transparent_40%),linear-gradient(132deg,#070a08_0%,#0b130e_36%,#10251b_72%,#080b0a_100%)] px-3 py-5 text-white sm:px-5 sm:py-10">
    <div className="pointer-events-none absolute -left-32 -top-24 h-[32rem] w-[32rem] rounded-full bg-emerald-500/15 blur-[110px]"/>
    <div className="pointer-events-none absolute -bottom-40 -right-20 h-[30rem] w-[30rem] rounded-full bg-teal-400/10 blur-[110px]"/>
    <div className="relative grid w-full max-w-6xl overflow-hidden rounded-[30px] border border-white/15 bg-[radial-gradient(ellipse_at_8%_0%,rgba(36,201,135,.14),transparent_52%),linear-gradient(145deg,rgba(16,37,27,.88),rgba(8,13,10,.93))] shadow-[0_35px_120px_rgba(0,0,0,.65),inset_0_1px_0_rgba(255,255,255,.12)] backdrop-blur-2xl md:min-h-[700px] md:grid-cols-[1.08fr_.92fr]">
      <section className="relative hidden min-h-[700px] overflow-hidden md:flex md:flex-col md:justify-between">
        <img src="https://digitalpromise.org/wp-content/uploads/2025/11/Children-showcasing-their-bootcamp-innovations.jpg" alt="Ugandan students presenting projects at a STEM bootcamp" className="absolute inset-0 h-full w-full object-cover object-center"/>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,15,10,.58)_0%,rgba(4,15,10,.12)_35%,rgba(4,15,10,.9)_100%)]"/>
        <div className="absolute inset-0 bg-[linear-gradient(125deg,rgba(8,45,27,.52),transparent_52%,rgba(5,12,9,.18))]"/>
        <div className="absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-emerald-300/20 blur-[90px]"/>
        <div className="relative z-10 flex items-center justify-between p-9">
          <Link href="/" className="flex items-center gap-3 rounded-2xl border border-white/20 bg-black/20 px-4 py-2.5 shadow-xl backdrop-blur-xl">
            <img src="/club-nexus-logo.svg" alt="Club Nexus" className="h-12 w-16 object-contain"/>
            <span className="text-[10px] font-medium uppercase tracking-[.25em] text-white/75">Club Nexus</span>
          </Link>
          <span className="rounded-full border border-white/20 bg-black/20 px-3 py-1.5 text-[10px] uppercase tracking-[.18em] text-white/80 backdrop-blur-xl">Uganda · Connected</span>
        </div>
        <div className="relative z-10 p-9 pb-10">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200/25 bg-[#0b2418]/65 px-3 py-2 text-[10px] font-semibold uppercase tracking-[.2em] text-emerald-100 shadow-lg backdrop-blur-xl"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_12px_rgba(110,231,183,.9)]"/> One connected community</div>
          <h1 className="max-w-xl text-5xl font-semibold leading-[1.08] tracking-[-.04em] text-white">Big things happen when <span className="text-emerald-200">clubs connect.</span></h1>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/75">Discover opportunities, meet school club leaders and build projects with people beyond your school gates.</p>
          <div className="mt-8 flex max-w-md items-center gap-3 rounded-2xl border border-white/20 bg-black/25 p-4 shadow-2xl backdrop-blur-2xl">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-200/25 bg-emerald-300/15 text-emerald-100"><span className="text-lg">✳</span></div>
            <div><p className="text-xs font-semibold text-white">A network built around people</p><p className="mt-1 text-[11px] leading-5 text-white/60">Clubs · Schools · Organisations · Opportunities</p></div>
          </div>
          <p className="mt-5 text-[9px] text-white/45">Photo: Digital Promise · STEM bootcamp archive</p>
        </div>
      </section>
      <section className="relative flex flex-col justify-center p-5 sm:p-9 md:p-12 lg:p-14">
        <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-emerald-400/[.08] blur-[80px]"/>
        <div className="relative z-10">
          <Link href="/" className="mb-8 inline-flex items-center gap-2 text-xs text-zinc-400 transition hover:text-white"><ArrowLeft size={14}/> Back to Club Nexus</Link>
          <div className="mb-8 flex items-center gap-3 md:hidden"><img src="/club-nexus-logo.svg" alt="Club Nexus" className="h-14 w-20 object-contain"/><span className="text-[10px] uppercase tracking-[.24em] text-zinc-500">The school club network</span></div>
          <div className="text-[10px] font-semibold uppercase tracking-[.24em] text-emerald-300">Welcome back</div>
          <h2 className="mt-3 text-4xl font-semibold tracking-[-.04em]">Sign in<span className="text-emerald-300">.</span></h2>
          <p className="mt-3 max-w-sm text-sm leading-6 text-zinc-400">Your school club community is one sign-in away.</p>
          <form onSubmit={submit} className="mt-9 space-y-5">
            <label className="block text-xs font-medium text-zinc-300">Email address<span className="glass-input mt-2 flex items-center gap-3 rounded-xl px-4 py-3.5"><Mail size={16} className="shrink-0 text-emerald-300/70"/><input name="email" type="email" required autoComplete="email" placeholder="you@example.com" className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-zinc-600"/></span></label>
            <label className="block text-xs font-medium text-zinc-300">Password<span className="glass-input mt-2 flex items-center gap-3 rounded-xl px-4 py-3.5"><LockKeyhole size={16} className="shrink-0 text-emerald-300/70"/><input name="password" type={show?"text":"password"} required autoComplete="current-password" placeholder="Enter your password" className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-zinc-600"/><button type="button" onClick={()=>setShow(!show)} aria-label="Toggle password visibility" className="text-zinc-500 transition hover:text-white">{show?<EyeOff size={16}/>:<Eye size={16}/>}</button></span></label>
            <button disabled={busy} className="group flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200/20 bg-gradient-to-r from-emerald-400 to-emerald-300 px-4 py-4 text-sm font-bold text-[#06110b] shadow-[0_10px_30px_rgba(16,185,129,.22)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_38px_rgba(16,185,129,.32)] disabled:opacity-50">{busy?"Signing in…":"Sign in"} <ArrowRight size={16} className="transition group-hover:translate-x-1"/></button>
          </form>
          {message&&<p role="status" className="mt-4 rounded-xl border border-white/10 bg-white/[.05] p-3 text-xs leading-5 text-zinc-300 backdrop-blur-xl">{message}</p>}
          <div className="my-8 flex items-center gap-3"><span className="h-px flex-1 bg-white/10"/><span className="text-[10px] uppercase tracking-[.18em] text-zinc-600">New to the network?</span><span className="h-px flex-1 bg-white/10"/></div>
          <Link href="/register" className="flex w-full items-center justify-center rounded-xl border border-white/15 bg-white/[.035] px-4 py-3.5 text-sm font-semibold text-white/85 backdrop-blur-xl transition hover:border-emerald-300/35 hover:bg-emerald-300/[.07]">Create an account</Link>
          <p className="mt-8 text-center text-[10px] leading-5 text-zinc-600">Keep your password private. School and organisation privileges require verification.</p>
        </div>
      </section>
    </div>
  </main>;
}
