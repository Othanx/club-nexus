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
  return <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080a09] px-4 py-10 text-white">
    <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl"/>
    <div className="relative grid w-full max-w-5xl overflow-hidden rounded-[28px] border border-white/10 bg-[#101511]/90 shadow-2xl backdrop-blur-xl md:grid-cols-2">
      <section className="hidden min-h-[620px] flex-col justify-between bg-[radial-gradient(circle_at_20%_15%,#17623c,transparent_42%),linear-gradient(145deg,#0d281b,#080a09_75%)] p-10 md:flex">
        <Link href="/" className="flex items-center gap-3"><img src="/club-nexus-logo.svg" alt="Club Nexus" className="h-16 w-24 object-contain" /><span><small className="block text-xs text-emerald-100/50">The school club network</small></span></Link>
        <div><div className="mb-4 text-xs font-semibold uppercase tracking-[.24em] text-emerald-300">One connected community</div><h1 className="max-w-md text-4xl font-semibold leading-tight">Your next big idea could start with another school.</h1><p className="mt-4 max-w-sm text-sm leading-6 text-emerald-50/60">Meet club leaders, find independently organised events and build meaningful projects across Uganda.</p></div>
        <p className="text-xs text-white/35">Connecting Clubs. Empowering Communities. Creating Opportunities.</p>
      </section>
      <section className="p-7 sm:p-10 md:p-12">
        <Link href="/" className="mb-10 inline-flex items-center gap-2 text-xs text-zinc-400 hover:text-white"><ArrowLeft size={14}/> Back to Club Nexus</Link>
        <div className="mb-8 md:hidden"><img src="/club-nexus-logo.svg" alt="Club Nexus" className="h-14 w-20 object-contain" /></div>
        <div className="text-xs font-semibold uppercase tracking-[.2em] text-emerald-400">Welcome back</div><h2 className="mt-2 text-3xl font-semibold">Sign in</h2><p className="mt-2 text-sm text-zinc-500">Access your school club community.</p>
        <form onSubmit={submit} className="mt-8 space-y-5">
          <label className="block text-xs text-zinc-300">Email address<span className="mt-2 flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-4 py-3"><Mail size={16} className="text-zinc-500"/><input name="email" type="email" required autoComplete="email" placeholder="you@example.com" className="w-full bg-transparent text-sm outline-none placeholder:text-zinc-600"/></span></label>
          <label className="block text-xs text-zinc-300">Password<span className="mt-2 flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-4 py-3"><LockKeyhole size={16} className="text-zinc-500"/><input name="password" type={show?"text":"password"} required autoComplete="current-password" placeholder="Enter your password" className="w-full bg-transparent text-sm outline-none placeholder:text-zinc-600"/><button type="button" onClick={()=>setShow(!show)} aria-label="Toggle password visibility" className="text-zinc-500">{show?<EyeOff size={16}/>:<Eye size={16}/>}</button></span></label>
          <button disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3.5 text-sm font-semibold text-black hover:bg-emerald-400 disabled:opacity-50">{busy?"Signing in…":"Sign in"} <ArrowRight size={16}/></button>
        </form>
        {message&&<p role="status" className="mt-4 rounded-xl border border-white/10 bg-white/[.04] p-3 text-xs leading-5 text-zinc-300">{message}</p>}
        <p className="mt-8 text-center text-sm text-zinc-500">New to the network? <Link href="/register" className="font-semibold text-emerald-400 hover:text-emerald-300">Create an account</Link></p>
        <p className="mt-8 text-center text-[10px] leading-5 text-zinc-600">Keep your password private. School and organisation privileges require verification.</p>
      </section>
    </div>
  </main>;
}
