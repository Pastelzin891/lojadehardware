import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import Footer from "./Components/Footer";

import Home from "./Pages/Home";
import Vitrine from "./Pages/Vitrine";
import Detalhes from "./Pages/Detalhes";
import Sobre from "./Pages/Sobre";
function App() {
  return (
    <BrowserRouter>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/vitrine" element={<Vitrine />} />
          <Route path="/produto/:id" element={<Detalhes />} />
          <Route path="/sobre" element={<Sobre />} />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
