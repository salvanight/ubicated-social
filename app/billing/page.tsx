"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import WaffleNav from "@/components/WaffleNav";

const PACKS = [
  { id: "credits_100", name: "Starter Pack", price: "$49 USD", credits: "100 Créditos", desc: "Ideal para comenzar operaciones en Ubicated™ Social." },
  { id: "credits_500", name: "Growth Pack", price: "$199 USD", credits: "500 Créditos", desc: "Ahorro del 20% válido en todo el ecosistema Ubicated™." },
  { id: "byok_pro_monthly", name: "BYOK Pro", price: "$149 / mes", credits: "Ilimitado + 250 cr", desc: "Uso continuo con tus propias APIs y herramientas desbloqueadas." },
  { id: "credits_1500", name: "DealMaker Pack", price: "$499 USD", credits: "1,500 Créditos", desc: "Volumen corporativo multi-país sin vencimiento." },
];

export default function BillingPage() {
  const [email, setEmail] = useState<string>("");

  useEffect(() => {
    setEmail(localStorage.getItem("ubicated_user_email") || "");
  }, []);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#0b0b0e", color: "#f4f4f5" }}>
      <header style={{ borderBottom: "1px solid #23232a", background: "#0d0d11", padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, color: "#fff", textDecoration: "none" }}>
          <img src="/brand-mark.png" alt="Ubicated™ Social" width={28} height={28} style={{ borderRadius: 8, background: "#121216", padding: 3 }} />
          <strong>Ubicated™ Social · Créditos</strong>
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {email && <span style={{ fontSize: 12, color: "#a1a1aa" }}>{email}</span>}
          <WaffleNav current="ubicated-social" />
          <a href="https://ubicated.com/tools/social" style={{ padding: "8px 14px", borderRadius: 10, border: "1px solid #303038", color: "#fff", fontSize: 12, textDecoration: "none" }}>
            Abrir Workspace
          </a>
        </div>
      </header>
      <main style={{ flex: 1, maxWidth: 1020, width: "100%", margin: "0 auto", padding: "48px 24px" }}>
        <h1 style={{ fontSize: 32, margin: "0 0 8px" }}>Comprar Créditos Unificados</h1>
        <p style={{ color: "#a1a1aa", fontSize: 14, marginBottom: 28 }}>
          Tu saldo funciona en <strong>Ubicated™ Social</strong> (Gratis) y en las 12 herramientas del ecosistema Ubicated™. Acepta tarjeta Stripe y USDC on-chain.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
          {PACKS.map((p) => (
            <div key={p.id} style={{ padding: 22, borderRadius: 18, border: "1px solid #27272e", background: "#141418", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 16 }}>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#8b5cf6", textTransform: "uppercase" }}>{p.name}</div>
                <div style={{ fontSize: 28, fontWeight: 800, marginTop: 6 }}>{p.price}</div>
                <div style={{ fontSize: 12, color: "#34d399", fontFamily: "monospace", marginTop: 4 }}>{p.credits}</div>
                <p style={{ fontSize: 12, color: "#a1a1aa", marginTop: 10, lineHeight: 1.5 }}>{p.desc}</p>
              </div>
              <a
                href={"https://ubicated.com/tools/billing?pack=" + p.id}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "block", textAlign: "center", padding: "10px 14px", borderRadius: 10, background: "#8b5cf6", color: "#09090b", fontWeight: 700, fontSize: 12, textDecoration: "none" }}
              >
                Pagar con Tarjeta / USDC →
              </a>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 28, padding: 18, borderRadius: 14, border: "1px solid #27272e", background: "#141418", fontSize: 12, color: "#a1a1aa" }}>
          Tesorería Web3 oficial (USDC / Polygon / Ethereum / Base): <code style={{ color: "#8b5cf6" }}>0x5731Ed813aCDcd0dA643ceb4508EfaCab9A8e48F</code>
        </div>
      </main>
    </div>
  );
}
