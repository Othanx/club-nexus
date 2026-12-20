import {
  Activity, ArrowUpRight, Bell, CalendarDays, Compass, FolderKanban,
  Handshake, LayoutDashboard, MessageCircle, Search, Settings, ShieldCheck,
  Users, UsersRound, Building2, GraduationCap
} from "lucide-react";

const menu = [
  ["Overview", LayoutDashboard], ["Discover clubs", Compass], ["My clubs", Users],
  ["Organisations", Building2], ["Events", CalendarDays], ["Projects", FolderKanban],
  ["Opportunities", GraduationCap], ["Nexus Connect", MessageCircle],
];

const featured = [
  { name: "STEM & Innovation Club", school: "Kampala · Central Region", tag: "Science & Technology", tint: "from-emerald-900 to-slate-900", initials: "SI" },
  { name: "Young Environmentalists", school: "Mbarara · Western Region", tag: "Environment", tint: "from-lime-950 to-slate-900", initials: "YE" },
  { name: "Debate & Public Speaking", school: "Gulu · Northern Region", tag: "Leadership", tint: "from-teal-950 to-slate-900", initials: "DP" },
];

export default function Home() {
  return (
    <main className="min-h-screen md:flex">
      <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-[#0c0f0d] p-5 md:flex md:flex-col">
        <div className="mb-10 flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-500 text-black"><UsersRound size={22}/></div>
          <div><div className="font-bold tracking-wide">CLUB NEXUS</div><div className="text-xs text-zinc-500">The school club network</div></div>
        </div>
        <div className="mb-3 text-[10px] font-bold uppercase tracking-[.2em] text-zinc-600">Workspace</div>
        <nav className="space-y-1">
          {menu.map(([label, Icon], i) => {
            const I = Icon as typeof LayoutDashboard;
            return <a key={label as string} href="#" className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm ${i === 0 ? "bg-emerald-500/15 text-emerald-300" : "text-zinc-400 hover:bg-white/5 hover:text-white"}`}><I size={17}/>{label as string}{label === "Nexus Connect" && <span className="ml-auto rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-300">New</span>}</a>;
          })}
        </nav>
        <div className="mt-auto rounded-2xl border border-white/10 bg-white/[.03] p-4">
          <ShieldCheck className="mb-2 text-emerald-400" size={20}/>
          <div className="text-sm font-semibold">Verified community</div>
          <p className="mt-1 text-xs leading-5 text-zinc-500">A trusted network for schools, clubs and approved partners.</p>
        </div>
        <a href="#" className="mt-4 flex items-center gap-3 px-3 py-2 text-sm text-zinc-500"><Settings size={17}/> Settings</a>
      </aside>
      <section className="min-w-0 flex-1">
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#080a09]/90 px-5 py-4 backdrop-blur-xl md:px-9">
          <div className="flex items-center gap-2 md:hidden"><div className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-500 text-black"><UsersRound size={19}/></div><b>CLUB NEXUS</b></div>
          <div className="hidden w-full max-w-lg items-center gap-3 rounded-xl border border-white/10 bg-white/[.04] px-4 py-3 md:flex"><Search size={17} className="text-zinc-500"/><span className="text-sm text-zinc-500">Search clubs, schools, events and people...</span><kbd className="ml-auto text-xs text-zinc-600">⌘ K</kbd></div>
          <div className="flex items-center gap-4"><button aria-label="Notifications" className="text-zinc-400"><Bell size={19}/></button><div className="grid h-9 w-9 place-items-center rounded-full border border-emerald-400/30 bg-emerald-500/10 text-xs font-bold text-emerald-300">CN</div></div>
        </header>
        <div className="mx-auto max-w-7xl px-5 py-8 md:px-9">
          <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div><div className="mb-2 text-xs font-semibold uppercase tracking-[.22em] text-emerald-400">Your national club network</div><h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Discover what’s happening.</h1><p className="mt-2 max-w-xl text-sm text-zinc-500">Meet clubs, connect with student leaders and find opportunities to make things happen.</p></div>
            <button className="flex w-fit items-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-black hover:bg-emerald-400">Explore network <ArrowUpRight size={16}/></button>
          </div>
          <div className="mb-9 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
            <div className="relative overflow-hidden rounded-3xl border border-emerald-400/15 bg-gradient-to-br from-[#123b2a] via-[#10251c] to-[#111715] p-7 md:p-9">
              <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-emerald-400/10 blur-3xl"/>
              <div className="relative max-w-xl"><span className="rounded-full border border-emerald-300/20 bg-black/20 px-3 py-1 text-xs text-emerald-200">THE NEXUS NETWORK</span><h2 className="mt-5 text-3xl font-semibold leading-tight md:text-4xl">Great ideas grow<br/>when clubs connect.</h2><p className="mt-3 max-w-md text-sm leading-6 text-emerald-50/60">Find collaborators across Uganda, discover events and turn shared ideas into real projects.</p><button className="mt-6 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-black">Discover clubs</button></div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-[#111512] p-6">
              <div className="flex items-center justify-between"><div className="text-sm font-semibold">Your network</div><Activity size={17} className="text-emerald-400"/></div>
              <div className="mt-6 space-y-5">
                {[[ "Connect","Build relationships with verified club presidents."],["Collaborate","Start projects with clubs at other schools."],["Participate","Find events and opportunities nationwide."]].map(([a,b])=><div key={a} className="flex gap-3"><div className="mt-1 h-2 w-2 rounded-full bg-emerald-400"/><div><div className="text-sm font-medium">{a}</div><div className="mt-1 text-xs leading-5 text-zinc-500">{b}</div></div></div>)}
              </div>
            </div>
          </div>
          <div className="mb-4 flex items-end justify-between"><div><h2 className="text-xl font-semibold">Featured clubs</h2><p className="mt-1 text-xs text-zinc-500">Discover communities doing interesting work.</p></div><a href="#" className="text-xs text-emerald-400">View all <ArrowUpRight className="inline" size={13}/></a></div>
          <div className="grid gap-4 md:grid-cols-3">
            {featured.map((club) => <article key={club.name} className="overflow-hidden rounded-2xl border border-white/10 bg-[#111512]"><div className={`flex h-36 items-end bg-gradient-to-br ${club.tint} p-5`}><div className="grid h-12 w-12 place-items-center rounded-xl border border-white/15 bg-black/20 text-lg font-bold">{club.initials}</div></div><div className="p-5"><div className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400">{club.tag}</div><h3 className="mt-2 font-semibold">{club.name}</h3><p className="mt-1 text-xs text-zinc-500">{club.school}</p><div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-zinc-400"><span>School club</span><ArrowUpRight size={15}/></div></div></article>)}
          </div>
          <div className="mt-9 grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-[#111512] p-6"><div className="flex items-center gap-2 font-semibold"><CalendarDays size={18} className="text-emerald-400"/> Upcoming events</div><p className="mt-3 text-sm text-zinc-500">Events published by verified schools and organisers will appear here.</p></div>
            <div className="rounded-2xl border border-white/10 bg-[#111512] p-6"><div className="flex items-center gap-2 font-semibold"><Handshake size={18} className="text-emerald-400"/> Collaboration opportunities</div><p className="mt-3 text-sm text-zinc-500">Find clubs looking for partners on inter-school projects.</p></div>
          </div>
          <footer className="mt-12 border-t border-white/10 py-6 text-xs text-zinc-600">Club Nexus · Connecting Clubs. Empowering Communities. Creating Opportunities.</footer>
        </div>
      </section>
    </main>
  );
}
