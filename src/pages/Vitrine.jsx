import "./Vitrine.css";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";


function Vitrine() {
  const [produtos, setProdutos] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/produtos")
      .then((res) => res.json())
      .then((data) => setProdutos(data));
  }, []);

  return (
    <div className="vitrine">
      <h1>Vitrine de Produtos</h1>

      <div className="grid">
        {produtos.map((p) => (
          <Link className="card" key={p.id} to={`/produto/${p.id}`}>
            <img src={p.imagem} className="card-img" />
            <h2>{p.nome}</h2>
            <p>R$ {p.preco}</p>
            <p className="avaliacao">⭐ {p.avaliacao}</p>

          </Link>
        ))}
      </div>
    </div>
  );
}

export default Vitrine;


