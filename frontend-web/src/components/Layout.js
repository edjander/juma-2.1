import React from "react";

export default function Layout({ children }) {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#900D0D",
      color: "white",
      fontFamily: "Arial, sans-serif",
      padding: "20px"
    }}>

      {/* TOPO DO SISTEMA */}
      <header style={{
        background: "#B30000",
        padding: "20px",
        borderRadius: "10px",
        marginBottom: "25px",
        border: "3px solid #FFD300",
        textAlign: "center",
        boxShadow: "0 4px 10px rgba(0,0,0,0.4)"
      }}>
        <h1 style={{ margin: 0, fontSize: "28px", fontWeight: "bold" }}>
          🎪 JUMA 2.0 — Gerenciador de Roteiros
        </h1>
        <p style={{ marginTop: 8, color: "#FFD300", fontSize: "16px" }}>
          Boi Garantido — Sistema Oficial
        </p>
      </header>

      {/* CONTEÚDO CENTRAL */}
      <div style={{
        background: "white",
        color: "#222",
        borderRadius: "12px",
        padding: "25px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
        maxWidth: "1200px",
        margin: "0 auto"
      }}>
        {children}
      </div>

    </div>
  );
}
