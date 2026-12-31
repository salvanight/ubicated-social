"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    localStorage.setItem("ubicated_user_email", email.trim().toLowerCase());
    router.push("/billing");
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#0b0b0e", color: "#fff", padding: 24 }}>
      <div style={{ width: "100%", maxWidth: 420, padding: 28, borderRadius: 20, border: "1px solid #27272e", background: "#141418" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
          <img src="/brand-mark.png" alt="Ubicated™ Social" width={32} height={32} style={{ borderRadius: 8, background: "#121216", padding: 3 }} />
          <div>
            <div style={{ fontWeight: 700, fontSize: 16 }}>Ubicated™ Social</div>
            <div style={{ fontSize: 11, color: "#a1a1aa" }}>Acceso SSO · Ecosistema Ubicated™</div>
          </div>
        </div>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <input required type="email" placeholder="Correo corporativo" value={email} onChange={(e) => setEmail(e.target.value)} style={{ padding: "11px 14px", borderRadius: 10, border: "1px solid #303038", background: "#0b0b0e", color: "#fff", fontSize: 13 }} />
          <input required type="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} style={{ padding: "11px 14px", borderRadius: 10, border: "1px solid #303038", background: "#0b0b0e", color: "#fff", fontSize: 13 }} />
          <button type="submit" style={{ padding: "12px", borderRadius: 10, border: "none", background: "#8b5cf6", color: "#09090b", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
            Iniciar sesión y gestionar créditos →
          </button>
        </form>
        <div style={{ marginTop: 16, textAlign: "center", fontSize: 12, color: "#a1a1aa" }}>
          <a href="https://ubicated.com/login" style={{ color: "#8b5cf6", textDecoration: "none" }}>Entrar con Google SSO en Ubicated™</a> · <Link href="/" style={{ color: "#a1a1aa" }}>Inicio</Link>
        </div>
      </div>
    </div>
  );
}
