"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ReviewActions({ endpoint, id }: { endpoint: "organisations" | "users"; id: string }) {
  const router = useRouter();
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState("");
  async function review(decision:"APPROVE"|"REJECT") {
    setBusy(true);setError("");
    try {
      const response = await fetch(`/api/admin/${endpoint}/${id}/review`, { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({decision}) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Review failed.");
      router.refresh();
    } catch (e) { setError(e instanceof Error ? e.message : "Review failed."); }
    finally { setBusy(false); }
  }
  return <div className="mt-4 flex flex-wrap items-center gap-2">
    <button disabled={busy} onClick={()=>review("APPROVE")} className="rounded-lg bg-emerald-500 px-3 py-2 text-xs font-semibold text-black disabled:opacity-50">{busy?"Saving…":"Approve"}</button>
    <button disabled={busy} onClick={()=>review("REJECT")} className="rounded-lg border border-rose-400/20 bg-rose-400/10 px-3 py-2 text-xs font-semibold text-rose-200 disabled:opacity-50">Reject</button>
    {error&&<span role="alert" className="text-xs text-rose-300">{error}</span>}
  </div>;
}
