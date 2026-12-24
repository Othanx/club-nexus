"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function RegisterPage(){
  const router=useRouter();
  const [accountType,setAccountType]=useState<"individual"|"organisation">("individual");
  const [message,setMessage]=useState("");
  const [busy,setBusy]=useState(false);
  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();setBusy(true);setMessage("");
    const form=new FormData(e.currentTarget);
    const payload=accountType==="individual" ? {
      accountType,
      displayName:form.get("displayName"),
      email:form.get("email"),
      password:form.get("password"),
      schoolName:form.get("schoolName"),
      requestedRole:form.get("requestedRole"),
    } : {
      accountType,
      displayName:form.get("displayName"),
      email:form.get("email"),
      password:form.get("password"),
      organisationName:form.get("organisationName"),
      organisationWebsite:form.get("organisationWebsite") || "",
      organisationDistrict:form.get("organisationDistrict") || "",
      organisationDescription:form.get("organisationDescription") || "",
    };
    try{
      const response=await fetch("/api/auth/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
      const result=await response.json();
      if(!response.ok) throw new Error(result.error||"Registration failed.");
      if(accountType==="individual"){ router.push(result.next || "/"); router.refresh(); }
      else { setMessage(result.message+" You can sign in after verification."); }
    }catch(error){setMessage(error instanceof Error?error.message:"Registration failed. Please try again.");}
    finally{setBusy(false);}
  }
  return <main className="flex min-h-screen items-center justify-center bg-[#080b0a] px-4 py-10 text-white">
    <div className="grid w-full max-w-5xl overflow-hidden rounded-[28px] border border-white/10 glass-panel shadow-2xl backdrop-blur-xl md:grid-cols-[.85fr_1.15fr]">
      <section className="relative flex min-h-[250px] flex-col justify-between overflow-hidden bg-[#07130d] p-7 sm:p-9 md:min-h-[680px] md:p-10">
        <img src="https://digitalpromise.org/wp-content/uploads/2025/11/Children-showcasing-their-bootcamp-innovations.jpg" alt="Students presenting their innovations at a STEM bootcamp" className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,15,10,.56)_0%,rgba(4,15,10,.18)_38%,rgba(4,15,10,.92)_100%)]"/>
        <div className="absolute inset-0 bg-[linear-gradient(125deg,rgba(8,45,27,.5),transparent_58%)]"/>
        <Link href="/" className="flex items-center gap-3"><img src="/club-nexus-logo.svg" alt="Club Nexus" className="h-16 w-24 object-contain" /></Link>
        <div><div className="text-xs font-semibold uppercase tracking-[.22em] text-emerald-300">Join the network</div><h1 className="mt-4 text-4xl font-semibold leading-tight">Make connections that move ideas forward.</h1><p className="mt-4 text-sm leading-6 text-emerald-50/60">A trusted space for school clubs, students and organisations to discover, collaborate and create opportunities.</p></div>
        <p className="text-xs text-white/60">Uganda first · Built for school communities</p>
      </section>
      <section className="p-7 sm:p-10 md:p-12">
        <Link href="/" className="mb-7 inline-flex items-center gap-2 text-xs text-zinc-400 hover:text-white"><ArrowLeft size={14}/> Back</Link>
        <div className="mb-7 md:hidden"><img src="/club-nexus-logo.svg" alt="Club Nexus" className="h-14 w-20 object-contain" /></div>
        <div className="text-xs font-semibold uppercase tracking-[.2em] text-emerald-400">Get started</div><h2 className="mt-2 text-3xl font-semibold">Create your account</h2><p className="mt-2 text-sm text-zinc-500">Choose the account that best describes you.</p>
        <div className="mt-6 grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-white/[.035] backdrop-blur-xl p-1">
          <button type="button" onClick={()=>setAccountType("individual")} className={`rounded-lg px-3 py-3 text-xs font-semibold ${accountType==="individual"?"bg-emerald-500 text-black":"text-zinc-400"}`}>Individual member</button>
          <button type="button" onClick={()=>setAccountType("organisation")} className={`rounded-lg px-3 py-3 text-xs font-semibold ${accountType==="organisation"?"bg-emerald-500 text-black":"text-zinc-400"}`}>Organisation</button>
        </div>
        <form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="text-xs text-zinc-300 sm:col-span-2">{accountType==="organisation"?"Representative's full name":"Full name"}<input name="displayName" required minLength={2} maxLength={80} autoComplete="name" placeholder="Your name" className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm outline-none focus:border-emerald-400/50"/></label>
          <label className="text-xs text-zinc-300 sm:col-span-2">Email address<input name="email" required type="email" autoComplete="email" placeholder="you@example.com" className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm outline-none focus:border-emerald-400/50"/></label>
          {accountType==="individual"?<>
            <label className="text-xs text-zinc-300">School
              <input name="schoolName" list="ugandan-school-options" required minLength={2} maxLength={120} placeholder="Search or type your school" autoComplete="organization" className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm outline-none focus:border-emerald-400/50"/>
              <datalist id="ugandan-school-options">
                <option value="St. Mary’s College Kisubi"/>
                <option value="King’s College Budo"/>
                <option value="Namilyango College"/>
                <option value="Gayaza High School"/>
                <option value="Mengo Senior School"/>
                <option value="Ntare School"/>
                <option value="Mbarara High School"/>
                <option value="St. Henry’s College Kitovu"/>
                <option value="Uganda Martyrs Secondary School Namugongo"/>
                <option value="Makerere College School"/>
                <option value="Kibuli Secondary School"/>
                <option value="Old Kampala Secondary School"/>
                <option value="Trinity College Nabbingo"/>
                <option value="Mt. St. Mary’s College Namagunga"/>
                <option value="Busoga College Mwiri"/>
                <option value="Kiira College Butiki"/>
                <option value="Wanyange Girls’ School"/>
                <option value="Tororo Girls School"/>
                <option value="Mengo Senior School"/>
                <option value="Jinja Senior Secondary School"/>
                <option value="Masaka Secondary School"/>
                <option value="Soroti Secondary School"/>
                <option value="Nkoma Secondary School"/>
                <option value="Mbale High School"/>
                <option value="Mbale Secondary School"/>
                <option value="St. Juliana High School"/>
              </datalist>
              <span className="mt-1 block text-[10px] text-zinc-600">Choose a suggestion or type your school's full name if it is not listed.</span>
            </label>
            <label className="text-xs text-zinc-300">Requested role<select name="requestedRole" className="mt-2 w-full rounded-xl border border-white/10 bg-[#151a16] px-4 py-3 text-sm outline-none"><option value="CLUB_MEMBER">Club member (instant access)</option><option value="CLUB_PRESIDENT">Club president (admin verification)</option></select></label>
          </>:<>
            <label className="text-xs text-zinc-300 sm:col-span-2">Organisation name<input name="organisationName" required minLength={2} maxLength={160} placeholder="Registered organisation name" className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm outline-none focus:border-emerald-400/50"/></label>
            <label className="text-xs text-zinc-300">Website (optional)<input name="organisationWebsite" type="url" placeholder="https://example.org" className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm outline-none focus:border-emerald-400/50"/></label>
            <label className="text-xs text-zinc-300">District (optional)<input name="organisationDistrict" maxLength={100} placeholder="District" className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm outline-none focus:border-emerald-400/50"/></label>
            <label className="text-xs text-zinc-300 sm:col-span-2">What does your organisation do? (optional)<textarea name="organisationDescription" rows={3} maxLength={1000} placeholder="Briefly describe your organisation and its work." className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm outline-none focus:border-emerald-400/50"/></label>
          </>}
          <label className="text-xs text-zinc-300 sm:col-span-2">Password (at least 10 characters)<input name="password" required type="password" minLength={10} maxLength={72} autoComplete="new-password" placeholder="Create a strong password" className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm outline-none focus:border-emerald-400/50"/></label>
          <label className="flex items-start gap-2 text-[11px] leading-5 text-zinc-500 sm:col-span-2"><input type="checkbox" required className="mt-1 accent-emerald-500"/> I agree to follow the community guidelines and understand that account privileges and submitted organisation details must be verified.</label>
          <button disabled={busy} className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3.5 text-sm font-semibold text-black hover:bg-emerald-400 disabled:opacity-50 sm:col-span-2">{busy?"Submitting…":"Create account"} <ArrowRight size={16}/></button>
        </form>
        {message&&<p role="status" className="mt-4 rounded-xl border border-white/10 bg-white/[.04] p-3 text-xs leading-5 text-zinc-300">{message}</p>}
        <p className="mt-7 text-center text-sm text-zinc-500">Already registered? <Link href="/login" className="font-semibold text-emerald-400">Sign in</Link></p>
        <p className="mt-6 text-[10px] leading-5 text-zinc-600">Club member accounts are activated immediately. Club president applications and organisation accounts require administration verification before their additional privileges are enabled.</p>
      </section>
    </div>
  </main>;
}
