import React from "react";
import "./RoteiroCard.css";

export default function RoteiroCard({ roteiro, onOpen, onEdit, onDelete }) {
  return (
    <div className="roteiro-card">
      <div className="roteiro-card-header">
        <h3>{roteiro.nome_apresentacao}</h3>
        <span className="roteiro-data">
          {new Date(roteiro.data).toLocaleDateString("pt-BR")} — {roteiro.horarioInicio}
        </span>
      </div>

      <div className="roteiro-card-content">
        <p>
          <strong>Quadros:</strong> {roteiro.quadros?.length || 0}
        </p>
        <p>
          <strong>Duração:</strong> {roteiro.tempo_apresentacao || "00:00:00"}
        </p>
        <p>
          <strong>Margem:</strong>{" "}
          <span className={roteiro.marginNegativa ? "negativo" : "positivo"}>
            {roteiro.margem}
          </span>
        </p>
      </div>

      <div className="roteiro-card-actions">
        <button className="btn-open" onClick={() => onOpen(roteiro)}>
          📋 Abrir
        </button>
        <button className="btn-edit" onClick={() => onEdit(roteiro)}>
          ✏️ Editar
        </button>
        <button className="btn-delete" onClick={() => onDelete(roteiro)}>
          🗑️ Excluir
        </button>
      </div>
    </div>
  );
}
