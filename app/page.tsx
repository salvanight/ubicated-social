import WaffleNav from "@/components/WaffleNav";

export default function HomePage() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#0b0b0e", color: "#f4f4f5" }}>
      <header style={{ borderBottom: "1px solid #23232a", background: "#0d0d11", padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ width: 12, height: 12, borderRadius: 999, background: "#8b5cf6" }} />
          <strong style={{ fontSize: 15, letterSpacing: "0.02em" }}>Ubicated™ Social</strong>
          <span style={{ fontSize: 11, color: "#a1a1aa" }}>· Red Verificada B2B / B2C</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <WaffleNav current="ubicated-social" />
          <a href="https://ubicated.com/tools/social" style={{ padding: "8px 16px", borderRadius: 10, background: "#8b5cf6", color: "#09090b", fontSize: 12, fontWeight: 700, textDecoration: "none" }}>
            Abrir Workspace
          </a>
        </div>
      </header>

      <main style={{ flex: 1, maxWidth: 1020, width: "100%", margin: "0 auto", padding: "64px 24px" }}>
        <span style={{ display: "inline-block", padding: "5px 14px", borderRadius: 999, border: "1px solid #8b5cf666", background: "#8b5cf618", color: "#8b5cf6", fontSize: 12, fontWeight: 700 }}>
          App Independiente · Ecosistema Ubicated™ · Consumo: Gratis
        </span>
        <h1 style={{ fontSize: 44, margin: "18px 0 14px", lineHeight: 1.12 }}>Ubicated™ Social</h1>
        <p style={{ fontSize: 17, color: "#a1a1aa", maxWidth: 720, lineHeight: 1.65 }}>Perfiles corporativos y personales, preferencias de industria/país y contacto directo con otros usuarios verificados B2B y B2C de la red Ubicated™.</p>

        <div style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a href="https://ubicated.com/tools/social" style={{ padding: "13px 24px", borderRadius: 12, background: "#8b5cf6", color: "#09090b", fontWeight: 700, fontSize: 14, textDecoration: "none" }}>
            Entrar con SSO Ubicated™ →
          </a>
          <a href="https://ubicated.com/tools/billing" style={{ padding: "13px 24px", borderRadius: 12, border: "1px solid #303038", background: "#141418", color: "#fff", fontWeight: 600, fontSize: 14, textDecoration: "none" }}>
            Gestionar Créditos Unificados
          </a>
        </div>

        <section style={{ marginTop: 52 }}>
          <h2 style={{ fontSize: 18, marginBottom: 14 }}>Capacidades principales</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 }}>
            <div style={{ padding: 18, borderRadius: 16, border: "1px solid #27272e", background: "#141418", fontSize: 13, color: "#d4d4d8", lineHeight: 1.5 }}>Perfiles verificados con insignia SafeInver™ KYB/Web3</div>
            <div style={{ padding: 18, borderRadius: 16, border: "1px solid #27272e", background: "#141418", fontSize: 13, color: "#d4d4d8", lineHeight: 1.5 }}>Filtros por enfoque B2B / B2C, sector comercial y país</div>
            <div style={{ padding: 18, borderRadius: 16, border: "1px solid #27272e", background: "#141418", fontSize: 13, color: "#d4d4d8", lineHeight: 1.5 }}>Conexión directa a oportunidades OTC, CRM y contratos WrapSPV™</div>
          </div>
        </section>

        <section style={{ marginTop: 52 }}>
          <h2 style={{ fontSize: 18, marginBottom: 14 }}>Tools recomendadas para potenciar Ubicated™ Social</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 }}>
            <a href="https://safeinver.vercel.app/vault" target="_blank" rel="noopener noreferrer" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 18, borderRadius: 16, border: "1px solid #27272e", background: "#141418", color: "#fff", textDecoration: "none", gap: 10 }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <strong style={{ fontSize: 14, color: "#8b5cf6" }}>SafeInver™ Vault</strong>
                  <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 999, background: "#232329", color: "#e4e4e7" }}>3 cr</span>
                </div>
                <p style={{ margin: "8px 0 0", fontSize: 12, color: "#a1a1aa", lineHeight: 1.5 }}>Activa tu insignia de contraparte verificada KYB/Web3.</p>
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#8b5cf6" }}>Abrir herramienta →</span>
            </a>
            <a href="https://ubicated-crm.vercel.app" target="_blank" rel="noopener noreferrer" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 18, borderRadius: 16, border: "1px solid #27272e", background: "#141418", color: "#fff", textDecoration: "none", gap: 10 }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <strong style={{ fontSize: 14, color: "#8b5cf6" }}>Ubicated™ CRM</strong>
                  <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 999, background: "#232329", color: "#e4e4e7" }}>1 cr</span>
                </div>
                <p style={{ margin: "8px 0 0", fontSize: 12, color: "#a1a1aa", lineHeight: 1.5 }}>Convierte conexiones de la red en oportunidades comerciales.</p>
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#8b5cf6" }}>Abrir herramienta →</span>
            </a>
            <a href="https://ubicated-otc.vercel.app" target="_blank" rel="noopener noreferrer" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 18, borderRadius: 16, border: "1px solid #27272e", background: "#141418", color: "#fff", textDecoration: "none", gap: 10 }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <strong style={{ fontSize: 14, color: "#8b5cf6" }}>Ubicated™ OTC</strong>
                  <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 999, background: "#232329", color: "#e4e4e7" }}>4 cr</span>
                </div>
                <p style={{ margin: "8px 0 0", fontSize: 12, color: "#a1a1aa", lineHeight: 1.5 }}>Descubre lotes en tránsito y oportunidades de factoraje.</p>
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#8b5cf6" }}>Abrir herramienta →</span>
            </a>
          </div>
        </section>
      </main>

      <footer style={{ borderTop: "1px solid #23232a", padding: "24px", textAlign: "center", fontSize: 12, color: "#71717a" }}>
        Ubicated™ Social — Parte del ecosistema interoperable Ubicated™ · SSO + Créditos Unificados + Dropbox BYO Storage
      </footer>
    </div>
  );
}
