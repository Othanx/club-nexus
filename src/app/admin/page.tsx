import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, ShieldCheck, Users, Building2, CalendarDays, ClipboardCheck, ScrollText } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";

const areas=[
 ["Account & organisation review","Review member and organisation applications; verify evidence before granting privileges.",Users],
 ["School and club verification","Verify school affiliations, patrons and club leadership before directory publication.",ShieldCheck],
 ["Events moderation","Review event submissions from independent organisers and retain source links.",CalendarDays],
 ["Venue oversight","Review venue-owner registrations, listing evidence and request disputes.",Building2],
 ["Committee governance","Committee appointments require approval from both Founder and Deputy Administrator.",ClipboardCheck],
 ["Audit trail","Record administrative decisions and sensitive changes for accountability.",ScrollText],
];

export default async function AdminPage(){
 const user=await getCurrentUser();
 if(!user) redirect("/login");
 const allowed=["FOUNDER","DEPUTY_ADMIN","COMMITTEE_ADMIN"];
 if(!allowed.includes(user.role)) return <main className="min-h-screen bg-[#080a09] px-4 py-16 text-white"><div className="mx-auto max-w-xl rounded-2xl border border-white/10 bg-[#111512] p-8"><ShieldCheck className="text-amber-300"/><h1 className="mt-4 text-2xl font-semibold">Administrator access required</h1><p className="mt-2 text-sm leading-6 text-zinc-400">This area is restricted to approved platform administrators. Your account does not currently have that role.</p><Link href="/" className="mt-6 inline-flex rounded-lg bg-emerald-500 px-4 py-3 text-xs font-semibold text-black">Return to Club Nexus</Link></div></main>;
 return <main className="min-h-screen bg-[#080a09] px-4 py-8 text-white sm:px-8"><div className="mx-auto max-w-5xl"><Link href="/" className="inline-flex items-center gap-2 text-xs text-zinc-500 hover:text-white"><ArrowLeft size={14}/> Dashboard</Link><div className="mt-9"><div className="text-xs font-semibold uppercase tracking-[.22em] text-emerald-400">Platform governance</div><h1 className="mt-2 text-4xl font-semibold">Administration framework</h1><p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-400">Signed in as {user.displayName}. Administrator actions will be enabled only through audited, permission-checked workflows.</p></div><div className="mt-7 rounded-2xl border border-emerald-400/20 bg-emerald-500/[.06] p-5"><div className="flex items-center gap-2 text-sm font-semibold text-emerald-200"><ShieldCheck size={17}/> Founder / Super Admin governance</div><p className="mt-2 text-xs leading-5 text-emerald-100/60">The Founder retains final approval over major platform decisions. Committee administrator appointments require joint Founder and Deputy Administrator approval. Public registration cannot claim a platform-admin role.</p></div><div className="mt-6 grid gap-4 md:grid-cols-2">{areas.map(([title,desc,Icon]:any)=><article key={title} className="rounded-2xl border border-white/10 bg-white/[.035] p-5"><Icon size={19} className="text-emerald-400"/><h2 className="mt-4 text-sm font-semibold">{title}</h2><p className="mt-2 text-xs leading-5 text-zinc-500">{desc}</p></article>)}</div><p className="mt-7 text-[10px] leading-5 text-zinc-600">Approval and moderation actions are not yet wired to live controls. This is the protected administrator shell.</p></div></main>
}
