import "./Header.css";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <div className="header-logo">
        <img src="https://cdn-icons-png.flaticon.com/512/906/906334.png" alt="logo" />
        <h2>HardBR</h2>
      </div>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/vitrine">Vitrine</Link>
        <Link to="/sobre">Sobre</Link>
      </nav>
    </header>
  );
}

export default Header;
