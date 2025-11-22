import React, { useEffect, useState } from "react";
import api from "../services/api";
import Layout from "../components/Layout";
import RoteiroCard from "../components/RoteiroCard";


export default function RoteirosPage() {
  const [roteiros, setRoteiros] = useState([]);
  const [loading, setLoading] = useState(true);

  async function carregarRoteiros() {
    try {
      const response = await api.get("/roteiros");
      setRoteiros(response.data);
    } catch (error) {
      console.error("Erro ao carregar roteiros:", error);
      alert("Não foi possível carregar os roteiros.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarRoteiros();
  }, []);

  return (
    <Layout>
      {loading ? (
        <p style={{ textAlign: "center", fontSize: "20px" }}>Carregando roteiros...</p>
      ) : (
        <>
          <h2 style={{ color: "#900D0D", marginBottom: "20px" }}>
            📋 Roteiros cadastrados
          </h2>

          {roteiros.length === 0 ? (
            <p>Nenhum roteiro cadastrado ainda.</p>
          ) : (
            <div>
              {roteiros.map((r) => (
               <RoteiroCard
                 key={r._id}
                 roteiro={r}
                 onOpen={() => alert("Abrir roteiros ainda não implementado!")}
                 onEdit={() => alert("Editar roteiro ainda não implementado!")}
                 onDelete={() => alert("Excluir roteiro ainda não implementado!")}
               />
             ))}
           </div>

          )}
        </>
      )}
    </Layout>
  );
}

