"use client";
import React, { useEffect, useState } from "react";

interface EcoApp { id: string; shortName: string; url: string; creditCost?: string; accentHex?: string; }

const FALLBACK: EcoApp[] = [
  { id: "ubicated", shortName: "Ubicated", url: "https://ubicated.com/tools", accentHex: "#fa4616" },
  { id: "safeinver", shortName: "SafeInver", url: "https://safeinver.vercel.app/vault", creditCost: "3 cr", accentHex: "#d4a429" },
  { id: "wrapspv", shortName: "WrapSPV", url: "https://wrapspv.vercel.app/desk", creditCost: "5 cr", accentHex: "#0e9488" },
  { id: "ubicated-re", shortName: "Ubicated RE", url: "https://ubicated-re.vercel.app", creditCost: "2 cr", accentHex: "#f59e0b" },
  { id: "safeinver-crossborder", shortName: "Crossborder", url: "https://safeinver-crossborder.vercel.app", creditCost: "5 cr", accentHex: "#eab308" },
  { id: "safeinver-shockabsorb", shortName: "ShockAbsorb", url: "https://safeinver-shockabsorb.vercel.app", creditCost: "4 cr", accentHex: "#f97316" },
  { id: "ubicated-otc", shortName: "Ubicated OTC", url: "https://ubicated-otc.vercel.app", creditCost: "4 cr", accentHex: "#06b6d4" },
  { id: "ubicated-crm", shortName: "CRM", url: "https://ubicated-crm.vercel.app", creditCost: "1 cr", accentHex: "#ec4899" },
  { id: "ubicated-social", shortName: "Social B2B", url: "https://ubicated-social.vercel.app", creditCost: "Gratis", accentHex: "#8b5cf6" },
  { id: "wrapspv-builder", shortName: "SPV Builder", url: "https://wrapspv-builder.vercel.app", creditCost: "5 cr", accentHex: "#14b8a6" },
  { id: "ubicated-medicare", shortName: "Medicare", url: "https://ubicated-medicare.vercel.app", creditCost: "2 cr", accentHex: "#ef4444" },
  { id: "billing", shortName: "Créditos", url: "https://ubicated.com/tools/billing", accentHex: "#f59e0b" },
];

export default function WaffleNav({ current }: { current: string }) {
  const [open, setOpen] = useState(false);
  const [apps, setApps] = useState<EcoApp[]>(FALLBACK);

  useEffect(() => {
    fetch("https://ubicated.com/api/v1/apps")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (Array.isArray(d?.apps) && d.apps.length > 0) {
          setApps([...d.apps, { id: "billing", shortName: "Créditos", url: d.billing_url || "https://ubicated.com/tools/billing", accentHex: "#f59e0b" }]);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div style={{ position: "relative" }}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Apps del Ecosistema Ubicated"
        style={{ width: 38, height: 38, borderRadius: 999, border: "1px solid #303036", background: "#18181b", color: "#f4f4f5", cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center" }}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <circle cx="3" cy="3" r="1.5" /><circle cx="8" cy="3" r="1.5" /><circle cx="13" cy="3" r="1.5" />
          <circle cx="3" cy="8" r="1.5" /><circle cx="8" cy="8" r="1.5" /><circle cx="13" cy="8" r="1.5" />
          <circle cx="3" cy="13" r="1.5" /><circle cx="8" cy="13" r="1.5" /><circle cx="13" cy="13" r="1.5" />
        </svg>
      </button>
      {open && (
        <div style={{ position: "absolute", right: 0, marginTop: 10, width: 316, maxHeight: "75vh", overflowY: "auto", borderRadius: 22, border: "1px solid #2e2e36", background: "#0d0d10", padding: 12, boxShadow: "0 20px 50px rgba(0,0,0,0.6)", zIndex: 50 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, padding: "0 4px" }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: "#fff" }}>Ecosistema Ubicated™</span>
            <a href="https://ubicated.com/tools/billing" target="_blank" rel="noopener noreferrer" style={{ fontSize: 10, fontWeight: 700, color: "#8b5cf6", textDecoration: "none" }}>Recargar créditos →</a>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
            {apps.map((a) => (
              <a
                key={a.id}
                href={a.url}
                target={a.id === current ? undefined : "_blank"}
                rel={a.id === current ? undefined : "noopener noreferrer"}
                style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "10px 6px", borderRadius: 14, background: a.id === current ? "rgba(255,255,255,0.08)" : "#16161b", border: "1px solid #27272e", textDecoration: "none", color: "#f4f4f5", textAlign: "center" }}
              >
                <span style={{ width: 12, height: 12, borderRadius: 999, background: a.accentHex || "#8b5cf6", marginBottom: 6 }} />
                <span style={{ fontSize: 11, fontWeight: 600 }}>{a.shortName}</span>
                {a.creditCost && a.creditCost !== "Hub" && <span style={{ fontSize: 9, color: "#a1a1aa", marginTop: 2 }}>{a.creditCost}</span>}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
