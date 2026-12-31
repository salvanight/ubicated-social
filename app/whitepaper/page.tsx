import Link from "next/link";
import WaffleNav from "@/components/WaffleNav";

export default function WhitepaperPage() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#0b0b0e", color: "#f4f4f5" }}>
      <header style={{ borderBottom: "1px solid #23232a", background: "#0d0d11", padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, color: "#fff", textDecoration: "none" }}>
          <img src="/brand-mark.png" alt="Ubicated™ Social" width={28} height={28} style={{ borderRadius: 8, background: "#121216", padding: 3 }} />
          <strong>Ubicated™ Social</strong>
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <WaffleNav current="ubicated-social" />
          <Link href="/billing" style={{ padding: "8px 14px", borderRadius: 10, background: "#8b5cf6", color: "#09090b", fontSize: 12, fontWeight: 700, textDecoration: "none" }}>
            Comprar Créditos
          </Link>
        </div>
      </header>
      <main style={{ flex: 1, maxWidth: 820, width: "100%", margin: "0 auto", padding: "48px 24px", lineHeight: 1.7 }}>
        <Link href="/" style={{ color: "#a1a1aa", fontSize: 12, textDecoration: "none" }}>← Volver a Ubicated™ Social</Link>
        <h1 style={{ fontSize: 36, margin: "16px 0 8px" }}>Whitepaper — Ubicated™ Social</h1>
        <p style={{ color: "#8b5cf6", fontSize: 14, fontWeight: 700, marginBottom: 24 }}>Red Verificada B2B / B2C</p>
        <section style={{ padding: 24, borderRadius: 18, border: "1px solid #27272e", background: "#141418", marginBottom: 18 }}>
          <h2 style={{ fontSize: 18, marginTop: 0 }}>1. Tesis Operativa</h2>
          <p style={{ color: "#d4d4d8", fontSize: 14 }}>Ubicated™ Social elimina el ruido de redes abiertas al conectar usuarios B2B y B2C con identidad verificable SafeInver™, preferencias comerciales claras y salto directo a CRM, OTC y contratos WrapSPV™.</p>
        </section>
        <section style={{ padding: 24, borderRadius: 18, border: "1px solid #27272e", background: "#141418", marginBottom: 18 }}>
          <h2 style={{ fontSize: 18, marginTop: 0 }}>2. Seguridad &amp; Arquitectura Dual-DB</h2>
          <p style={{ color: "#d4d4d8", fontSize: 14 }}>Opera con identidad SSO compartida en el ecosistema Ubicated™, cifrado TLS + AES-256-GCM, respaldo privado en Dropbox del usuario y soporte para base de datos Tier 2 independiente en AWS RDS PostgreSQL.</p>
        </section>
        <section style={{ padding: 24, borderRadius: 18, border: "1px solid #27272e", background: "#141418" }}>
          <h2 style={{ fontSize: 18, marginTop: 0 }}>3. Economía de Créditos (Gratis)</h2>
          <p style={{ color: "#d4d4d8", fontSize: 14 }}>Cada operación consume <strong>Gratis</strong> del saldo unificado Ubicated™, recargable directamente en <Link href="/billing" style={{ color: "#8b5cf6" }}>/billing</Link> con tarjeta Stripe o USDC hacia la tesorería oficial <code>0x5731Ed813aCDcd0dA643ceb4508EfaCab9A8e48F</code>.</p>
        </section>
      </main>
    </div>
  );
}
