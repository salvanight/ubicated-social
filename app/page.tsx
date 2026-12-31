import Link from "next/link";
import WaffleNav from "@/components/WaffleNav";

export default function HomePage() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#0b0b0e", color: "#f4f4f5" }}>
      <header style={{ position: "sticky", top: 0, zIndex: 40, borderBottom: "1px solid #23232a", background: "#0d0d11ee", backdropFilter: "blur(10px)", padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, color: "#fff", textDecoration: "none" }}>
          <img src="/brand-mark.png" alt="Ubicated™ Social" width={30} height={30} style={{ borderRadius: 8, background: "#121216", padding: 3 }} />
          <strong style={{ fontSize: 15 }}>Ubicated™ Social</strong>
        </Link>
        <nav style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 12, fontWeight: 600 }}>
          <Link href="/whitepaper" style={{ color: "#d4d4d8", textDecoration: "none" }}>Whitepaper</Link>
          <a href="#security" style={{ color: "#d4d4d8", textDecoration: "none" }}>Security</a>
          <a href="#pricing" style={{ color: "#d4d4d8", textDecoration: "none" }}>Pricing</a>
          <a href="#faq" style={{ color: "#d4d4d8", textDecoration: "none" }}>FAQs</a>
        </nav>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <WaffleNav current="ubicated-social" />
          <Link href="/login" style={{ padding: "8px 14px", borderRadius: 10, background: "#8b5cf6", color: "#09090b", fontSize: 12, fontWeight: 700, textDecoration: "none" }}>
            Iniciar sesión
          </Link>
        </div>
      </header>

      <main style={{ flex: 1, maxWidth: 1040, width: "100%", margin: "0 auto", padding: "64px 24px" }}>
        {/* HERO */}
        <section style={{ textAlign: "center", maxWidth: 780, margin: "0 auto" }}>
          <span style={{ display: "inline-block", padding: "5px 14px", borderRadius: 999, border: "1px solid #8b5cf666", background: "#8b5cf618", color: "#8b5cf6", fontSize: 12, fontWeight: 700 }}>
            Ecosistema Ubicated™ · Consumo: Gratis
          </span>
          <h1 style={{ fontSize: 44, margin: "18px 0 14px", lineHeight: 1.12 }}>Ubicated™ Social</h1>
          <p style={{ fontSize: 17, color: "#a1a1aa", lineHeight: 1.65 }}>Perfiles corporativos y personales, preferencias de industria/país y contacto directo con otros usuarios verificados B2B y B2C de la red Ubicated™.</p>
          <div style={{ marginTop: 28, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/login" style={{ padding: "13px 24px", borderRadius: 12, background: "#8b5cf6", color: "#09090b", fontWeight: 700, fontSize: 14, textDecoration: "none" }}>
              Iniciar sesión &amp; Comprar Créditos →
            </Link>
            <Link href="/whitepaper" style={{ padding: "13px 24px", borderRadius: 12, border: "1px solid #303038", background: "#141418", color: "#fff", fontWeight: 600, fontSize: 14, textDecoration: "none" }}>
              Leer Whitepaper
            </Link>
          </div>
        </section>

        {/* COMPANION TOOLS */}
        <section style={{ marginTop: 64 }}>
          <h2 style={{ fontSize: 20, marginBottom: 16 }}>Tools relacionadas para potenciar Ubicated™ Social</h2>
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

        {/* SECURITY */}
        <section id="security" style={{ marginTop: 72, paddingTop: 40, borderTop: "1px solid #23232a" }}>
          <h2 style={{ fontSize: 26, marginBottom: 8 }}>Seguridad &amp; Privacidad Institucional</h2>
          <p style={{ color: "#a1a1aa", fontSize: 14, marginBottom: 20 }}>Aislamiento por usuario, arquitectura Dual-DB (Vercel + AWS RDS encriptada KMS) y respaldo privado en Dropbox.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 }}>
            <div style={{ padding: 18, borderRadius: 16, border: "1px solid #27272e", background: "#141418" }}>
              <strong style={{ color: "#8b5cf6", fontSize: 14 }}>Cifrado AES-256-GCM &amp; TLS</strong>
              <p style={{ fontSize: 12, color: "#a1a1aa", marginTop: 6 }}>Credenciales y documentos protegidos en tránsito y en reposo.</p>
            </div>
            <div style={{ padding: 18, borderRadius: 16, border: "1px solid #27272e", background: "#141418" }}>
              <strong style={{ color: "#8b5cf6", fontSize: 14 }}>AWS RDS Tier 2 Independiente</strong>
              <p style={{ fontSize: 12, color: "#a1a1aa", marginTop: 6 }}>Resguardo aislado con verificación de integridad SHA-256.</p>
            </div>
            <div style={{ padding: 18, borderRadius: 16, border: "1px solid #27272e", background: "#141418" }}>
              <strong style={{ color: "#8b5cf6", fontSize: 14 }}>Dropbox BYO Storage</strong>
              <p style={{ fontSize: 12, color: "#a1a1aa", marginTop: 6 }}>Cada usuario conserva copia privada de su información generada.</p>
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" style={{ marginTop: 72, paddingTop: 40, borderTop: "1px solid #23232a" }}>
          <h2 style={{ fontSize: 26, marginBottom: 8 }}>Pricing — Créditos Unificados</h2>
          <p style={{ color: "#a1a1aa", fontSize: 14, marginBottom: 20 }}>15 créditos gratis al registrarte. Consumo en Ubicated™ Social: <strong>Gratis</strong>.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 14 }}>
            {[
              { n: "Starter", p: "$49", c: "100 Créditos" },
              { n: "Growth", p: "$199", c: "500 Créditos" },
              { n: "BYOK Pro", p: "$149/mes", c: "Ilimitado + 250 cr" },
              { n: "DealMaker", p: "$499", c: "1,500 Créditos" },
            ].map((pl) => (
              <div key={pl.n} style={{ padding: 20, borderRadius: 16, border: "1px solid #27272e", background: "#141418", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 14 }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#8b5cf6" }}>{pl.n}</div>
                  <div style={{ fontSize: 28, fontWeight: 800, marginTop: 6 }}>{pl.p}</div>
                  <div style={{ fontSize: 12, color: "#34d399", fontFamily: "monospace", marginTop: 4 }}>{pl.c}</div>
                </div>
                <Link href="/login" style={{ textAlign: "center", padding: "10px", borderRadius: 10, background: "#8b5cf6", color: "#09090b", fontWeight: 700, fontSize: 12, textDecoration: "none" }}>
                  Comprar créditos
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* FAQS */}
        <section id="faq" style={{ marginTop: 72, paddingTop: 40, borderTop: "1px solid #23232a" }}>
          <h2 style={{ fontSize: 26, marginBottom: 16 }}>Preguntas Frecuentes (FAQs)</h2>
          <div style={{ display: "grid", gap: 12 }}>
            <div style={{ padding: 18, borderRadius: 14, border: "1px solid #27272e", background: "#141418" }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: "#fff" }}>¿Ubicated™ Social tiene costo?</div>
              <p style={{ margin: "6px 0 0", fontSize: 12, color: "#a1a1aa", lineHeight: 1.55 }}>Crear tu perfil, configurar preferencias y conectar en la red es gratis; los créditos solo se usan al ejecutar herramientas avanzadas.</p>
            </div>
            <div style={{ padding: 18, borderRadius: 14, border: "1px solid #27272e", background: "#141418" }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: "#fff" }}>¿Cómo obtengo la insignia de empresa verificada?</div>
              <p style={{ margin: "6px 0 0", fontSize: 12, color: "#a1a1aa", lineHeight: 1.55 }}>Emitiendo tu certificado en SafeInver™ Vault bajo la misma cuenta SSO.</p>
            </div>
            <div style={{ padding: 18, borderRadius: 14, border: "1px solid #27272e", background: "#141418" }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: "#fff" }}>¿Puedo usarlo para B2B y B2C?</div>
              <p style={{ margin: "6px 0 0", fontSize: 12, color: "#a1a1aa", lineHeight: 1.55 }}>Sí, puedes configurar tu perfil y filtros para ambos segmentos.</p>
            </div>
          </div>
        </section>
      </main>

      {/* INSTITUTIONAL FOOTER */}
      <footer style={{ borderTop: "1px solid #23232a", background: "#0d0d11", padding: "48px 24px 28px", fontSize: 12, color: "#a1a1aa" }}>
        <div style={{ maxWidth: 1040, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 28 }}>
          <div>
            <strong style={{ color: "#fff", fontSize: 14 }}>Ubicated™ Social</strong>
            <p style={{ marginTop: 8, lineHeight: 1.6 }}>Red Verificada B2B / B2C · Parte del ecosistema interoperable Ubicated™.</p>
            <div style={{ fontFamily: "monospace", fontSize: 10, color: "#8b5cf6", wordBreak: "break-all", marginTop: 8 }}>Wallet: 0x5731Ed813aCDcd0dA643ceb4508EfaCab9A8e48F</div>
          </div>
          <div>
            <strong style={{ color: "#fff" }}>Producto</strong>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 8 }}>
              <Link href="/whitepaper" style={{ color: "#a1a1aa", textDecoration: "none" }}>Whitepaper</Link>
              <a href="#security" style={{ color: "#a1a1aa", textDecoration: "none" }}>Security</a>
              <a href="#pricing" style={{ color: "#a1a1aa", textDecoration: "none" }}>Pricing</a>
              <a href="#faq" style={{ color: "#a1a1aa", textDecoration: "none" }}>FAQs</a>
            </div>
          </div>
          <div>
            <strong style={{ color: "#fff" }}>Ecosistema</strong>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 8 }}>
              <a href="https://ubicated.com" style={{ color: "#a1a1aa", textDecoration: "none" }}>Ubicated™ Hub</a>
              <a href="https://safeinver.vercel.app" style={{ color: "#a1a1aa", textDecoration: "none" }}>SafeInver™ Vault</a>
              <a href="https://wrapspv.vercel.app" style={{ color: "#a1a1aa", textDecoration: "none" }}>WrapSPV™ Desk</a>
              <Link href="/billing" style={{ color: "#a1a1aa", textDecoration: "none" }}>Comprar Créditos</Link>
            </div>
          </div>
          <div>
            <strong style={{ color: "#fff" }}>Contacto</strong>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 8 }}>
              <a href="mailto:support@ubicated.com" style={{ color: "#a1a1aa", textDecoration: "none" }}>support@ubicated.com</a>
              <Link href="/login" style={{ color: "#a1a1aa", textDecoration: "none" }}>Acceso SSO</Link>
            </div>
          </div>
        </div>
        <div style={{ maxWidth: 1040, margin: "32px auto 0", paddingTop: 20, borderTop: "1px solid #1f1f26", textAlign: "center", fontSize: 11 }}>
          © {new Date().getFullYear()} Ubicated™ Social · Ecosistema Ubicated™. Todos los derechos reservados.
        </div>
      </footer>
    </div>
  );
}
