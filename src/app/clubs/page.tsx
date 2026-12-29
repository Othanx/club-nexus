"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowUpRight, BookOpen, CheckCircle2, Compass, LockKeyhole, MessageCircle, Search, ShieldCheck, Users } from "lucide-react";

type Club = {
  id: string; name: string; category: string; description: string | null;
  school: string; district: string; schoolVerified: boolean;
  localMember: boolean; networkMember: boolean; localCount: number; networkCount: number;
};

export default function ClubsPage() {
  const [clubs, setClubs] = useState<Club[]>([]);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All clubs");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState("");
  const [notice, setNotice] = useState("");

  async function loadClubs() {
    setLoading(true);
    try {
      const response = await fetch("/api/clubs/community", { cache: "no-store" });
      if (response.status === 401) { window.location.href = "/login?next=%2Fclubs"; return; }
      const data = await response.json();
      setClubs(Array.isArray(data.clubs) ? data.clubs : []);
    } catch { setNotice("Clubs could not be loaded. Please try again."); }
    finally { setLoading(false); }
  }

  useEffect(() => { void loadClubs(); }, []);

  const categories = useMemo(() => ["All clubs", ...Array.from(new Set(clubs.map((club) => club.category))).sort()], [clubs]);
  const visible = clubs.filter((club) => {
    const text = [club.name, club.category, club.school, club.district, club.description || ""].join(" ").toLowerCase();
    return text.includes(query.toLowerCase()) && (filter === "All clubs" || club.category === filter);
  });

  async function joinCommunity(clubId: string) {
    setBusy(clubId); setNotice("");
    try {
      const response = await fetch("/api/clubs/community", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ clubId }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not join this community.");
      setNotice(data.message || "Joined.");
      await loadClubs();
    } catch (error) { setNotice(error instanceof Error ? error.message : "Could not join this community."); }
    finally { setBusy(""); }
  }

  return (
    <main className="min-h-screen bg-[#f6f5ef] px-4 py-6 text-[#183629] sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-[#577260] hover:text-[#173d2b]"><ArrowLeft size={16}/> Back to dashboard</Link>
        <header className="mt-8 rounded-[28px] border border-[#dce5d9] bg-gradient-to-br from-[#e8efe4] via-[#f5f5ee] to-[#d9e6d8] p-6 sm:p-9">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[.18em] text-[#54745a]"><Compass size={15}/> Discover the network</div>
          <h1 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">Find your people. Join more than one club.</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#506957]">Every club has a school-based local space and a wider network community. You can follow and join communities across schools without leaving the clubs you already belong to.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/80 bg-white/65 p-4"><LockKeyhole size={18} className="text-[#46714f]"/><div className="mt-2 text-sm font-semibold">Local club space</div><p className="mt-1 text-xs leading-5 text-[#65776a]">For members of that club at its own school.</p></div>
            <div className="rounded-2xl border border-white/80 bg-white/65 p-4"><MessageCircle size={18} className="text-[#46714f]"/><div className="mt-2 text-sm font-semibold">Network community</div><p className="mt-1 text-xs leading-5 text-[#65776a]">Cross-school conversations and shared updates.</p></div>
            <div className="rounded-2xl border border-white/80 bg-white/65 p-4"><ShieldCheck size={18} className="text-[#46714f]"/><div className="mt-2 text-sm font-semibold">Executive workspace</div><p className="mt-1 text-xs leading-5 text-[#65776a]">Private planning for verified club executives.</p></div>
          </div>
        </header>

        {notice && <div role="status" className="mt-5 rounded-xl border border-[#cbdcc9] bg-white px-4 py-3 text-sm text-[#365b40]">{notice}</div>}
        <section className="mt-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div><div className="text-xs font-semibold uppercase tracking-[.16em] text-[#66816a]">Club directory</div><h2 className="mt-1 text-2xl font-semibold">Explore school clubs</h2><p className="mt-1 text-sm text-[#718174]">Join the wider community of any club. Local membership remains school-specific.</p></div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <label className="flex items-center gap-2 rounded-xl border border-[#dce4d8] bg-white px-3 py-2.5"><Search size={16} className="text-[#809181]"/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search clubs or schools" className="w-full bg-transparent text-sm outline-none placeholder:text-[#9aa69a] sm:w-52"/></label>
              <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-xl border border-[#dce4d8] bg-white px-3 py-2.5 text-sm outline-none">{categories.map((category) => <option key={category}>{category}</option>)}</select>
            </div>
          </div>

          {loading ? <div className="mt-6 rounded-2xl border border-[#e1e7df] bg-white p-10 text-center text-sm text-[#718174]">Loading verified club listings…</div> :
            visible.length ? <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">{visible.map((club) => <article key={club.id} className="rounded-2xl border border-[#e0e7de] bg-white p-5 shadow-[0_8px_28px_rgba(29,58,37,.045)]">
              <div className="flex items-start justify-between gap-3"><span className="rounded-full bg-[#edf3eb] px-3 py-1 text-[11px] font-semibold text-[#4c7051]">{club.category}</span>{club.schoolVerified && <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#47754e]"><CheckCircle2 size={13}/> School verified</span>}</div>
              <h3 className="mt-4 text-lg font-semibold">{club.name}</h3><p className="mt-1 text-xs text-[#728174]">{club.school} · {club.district}</p>
              <p className="mt-3 min-h-10 text-sm leading-5 text-[#5f7063]">{club.description || "Connect with this school club and take part in its wider network discussions."}</p>
              <div className="mt-5 grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-[#f5f7f2] p-3"><div className="flex items-center gap-1.5 text-xs font-semibold"><LockKeyhole size={13}/> Local space</div><p className="mt-1 text-[11px] text-[#7a897c]">{club.localMember ? "You are a member" : "School members only"}</p></div>
                <div className="rounded-xl bg-[#f5f7f2] p-3"><div className="flex items-center gap-1.5 text-xs font-semibold"><Users size={13}/> Network</div><p className="mt-1 text-[11px] text-[#7a897c]">{club.networkCount} community members</p></div>
              </div>
              <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#edf0eb] pt-4">
                <span className="text-[11px] text-[#718174]">{club.networkMember ? "Following this community" : "Open to cross-school members"}</span>
                <button disabled={club.networkMember || busy === club.id} onClick={() => void joinCommunity(club.id)} className="rounded-xl bg-[#28563a] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#1e452e] disabled:cursor-default disabled:bg-[#e7eee5] disabled:text-[#4c7051]">{busy === club.id ? "Joining…" : club.networkMember ? "Joined" : "Join community"}</button>
              </div>
              <p className="mt-3 text-[10px] leading-4 text-[#849087]">Joining the network community does not grant access to the school-restricted local club space.</p>
            </article>)}</div> :
            <div className="mt-6 rounded-2xl border border-dashed border-[#cfdccc] bg-white/70 p-10 text-center"><BookOpen size={25} className="mx-auto text-[#739078]"/><h3 className="mt-3 font-semibold">{clubs.length ? "No clubs match this search" : "Club listings are being set up"}</h3><p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#718174]">{clubs.length ? "Try a different club name, school or category." : "Verified school clubs will appear here when they are added by authorised school or club administrators. We are not displaying invented club profiles."}</p></div>
          }
        </section>
        <section className="mt-8 rounded-2xl border border-[#dce5d9] bg-white p-5 sm:p-6"><div className="flex items-start gap-3"><div className="rounded-xl bg-[#edf3eb] p-2 text-[#47714f]"><ShieldCheck size={19}/></div><div><h2 className="font-semibold">How executive access works</h2><p className="mt-1 text-sm leading-6 text-[#68796c]">A club president verifies executives for their own club. Until approved, an executive applicant can use ordinary member features but cannot enter private planning conversations or publish as a verified executive. Verified executives receive a private workspace for club planning, tasks and event coordination.</p></div></div></section>
      </div>
    </main>
  );
}
