import { Link } from "react-router-dom";

export default function ProductCard({ produto }) {
  return (
    <div className="card">
      <img src={produto.imagem} alt={produto.nome} />

      <h3>{produto.nome}</h3>
      <p>R$ {produto.preco}</p>

      <Link className="btn" to={`/produtos/${produto.id}`}>
        Ver Detalhes
      </Link>
    </div>
  );
}
