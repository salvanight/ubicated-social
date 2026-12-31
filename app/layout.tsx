import React from "react";
export const metadata = { title: "Ubicated™ Social — Red Verificada B2B / B2C", description: "Perfiles corporativos y personales, preferencias de industria y contacto directo con otros usuarios B2B y B2C del ecosistema Ubicated™." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="es"><body style={{ margin: 0, background: "#0d0d0f", color: "#f4f4f5", fontFamily: "system-ui, sans-serif" }}>{children}</body></html>;
}
