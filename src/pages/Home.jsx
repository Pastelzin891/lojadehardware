import "./Home.css";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <img 
        src="https://cdn-icons-png.flaticon.com/512/906/906334.png"
        alt="Logo da loja"
        className="logo-home"
      />

      <h1 className="home-title">Bem-vindo à HardBR</h1>
      <p className="home-text">Os melhores componentes de hardware você encontra aqui!</p>

      <Link className="btn-vitrine" to="/vitrine">
        Acessar Vitrine
      </Link>
    </div>
  );
}

export default Home;

