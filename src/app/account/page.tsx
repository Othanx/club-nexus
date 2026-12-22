import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { ShieldCheck, Clock3, Building2 } from "lucide-react";

export default async function AccountPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const pending = user.status === "PENDING" || user.organisation?.status === "PENDING";
  return <main className="flex min-h-screen items-center justify-center bg-[#080a09] px-4 py-10 text-white">
    <section className="w-full max-w-xl rounded-3xl border border-white/10 bg-[#111512] p-8">
      <div className="grid h-12 w-12 place-items-center rounded-xl bg-emerald-500/10 text-emerald-300">{user.organisation ? <Building2/> : pending ? <Clock3/> : <ShieldCheck/>}</div>
      <p className="mt-6 text-xs font-semibold uppercase tracking-[.2em] text-emerald-400">Your Club Nexus account</p>
      <h1 className="mt-2 text-3xl font-semibold">Welcome, {user.displayName}</h1>
      <p className="mt-3 text-sm leading-6 text-zinc-400">{pending ? "Your account has been created. You can explore Club Nexus and use standard member features now. Your Club President application is still under review, so president-only tools remain locked until approval." : "Your account is active. More workspace features will appear as your school or organisation profile is completed."}</p>
      <div className="mt-7 rounded-xl border border-white/10 bg-black/20 p-4 text-sm">
        <div className="flex justify-between gap-3"><span className="text-zinc-500">Account status</span><span className={pending?"text-amber-300":"text-emerald-300"}>{pending?"Pending verification":"Active"}</span></div>
        <div className="mt-3 flex justify-between gap-3"><span className="text-zinc-500">Account email</span><span className="text-right text-zinc-200">{user.email}</span></div>
        {user.organisation && <div className="mt-3 flex justify-between gap-3"><span className="text-zinc-500">Organisation</span><span className="text-right text-zinc-200">{user.organisation.name}</span></div>}
        {user.schoolName && <div className="mt-3 flex justify-between gap-3"><span className="text-zinc-500">School</span><span className="text-right text-zinc-200">{user.schoolName}</span></div>}
      </div>
      <p className="mt-5 text-xs leading-5 text-zinc-600">Your Club President role is not active until approved. Until then, you have standard member access. Organisation accounts remain restricted while verification is pending. Never share your password or account session.</p>
      <div className="mt-7 flex flex-wrap gap-3"><Link href="/" className="rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-black">Explore Club Nexus</Link><form action="/api/auth/logout" method="post"><button className="rounded-xl border border-white/10 px-4 py-3 text-sm text-zinc-300">Sign out</button></form></div>
    </section>
  </main>;
}
