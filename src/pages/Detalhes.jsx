import "./Detalhes.css";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function Detalhes() {
  const { id } = useParams();
  const [produto, setProduto] = useState(null);
  const [erro, setErro] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function carregarProduto() {
      setLoading(true);
      setErro(null);
      setProduto(null);

      try {
        const url = `http://localhost:3001/produtos/${id}`;
        console.log("Buscando produto em:", url);

        const res = await fetch(url, { signal: controller.signal });

        if (!res.ok) {
          const text = await res.text().catch(() => "");
          throw new Error(`Resposta HTTP ${res.status} ${res.statusText}. Corpo: ${text}`);
        }

        const data = await res.json();
        console.log("Resposta do servidor (raw):", data);

        
        if (!data || !data.id) {
          throw new Error("Formato inválido: esperado um objeto produto com campo 'id'.");
        }

        
        const produtoNormalizado = {
          id: data.id,
          nome: data.nome,
          preco: data.preco,
          descricao: data.descricao,
          imagem: data.imagem,
          estoque: data.estoque,
          avaliacao: data.avaliacao,
          raw: data,
        };

        setProduto(produtoNormalizado);
      } catch (err) {
        if (err.name === "AbortError") {
          console.log("Fetch abortado");
          return;
        }
        console.error("Erro ao carregar produto:", err);
        setErro(String(err.message || err));
      } finally {
        setLoading(false);
      }
    }

    carregarProduto();
    return () => controller.abort();
  }, [id]);

  if (loading) {
    return <h2 className="carregando">Carregando...</h2>;
  }

  if (erro) {
    return (
      <div style={{ padding: 20 }}>
        <h2 className="carregando">Erro ao carregar produto ⚠️</h2>
        <pre style={{ whiteSpace: "pre-wrap" }}>{erro}</pre>
        <p>Abra o console do navegador (F12 → Console / Network) para mais detalhes.</p>
      </div>
    );
  }

  if (!produto) {
    return <h2 className="carregando">Produto não encontrado</h2>;
  }

  return (
    <div className="detalhes">
      <img
        src={produto.imagem || "https://via.placeholder.com/300?text=Sem+Imagem"}
        className="detalhes-img"
        alt={produto.nome}
      />

      <div className="detalhes-info">
        <h1>{produto.nome}</h1>
        <p className="descricao">{produto.descricao}</p>

        <p><strong>Preço:</strong> R$ {produto.preco}</p>
        <p><strong>Estoque:</strong> {produto.estoque} unidades</p>
        <p className="avaliacao"><strong>Avaliação:</strong> ⭐ {produto.avaliacao}</p>

        <hr />

       
      </div>
    </div>
  );
}

export default Detalhes;



