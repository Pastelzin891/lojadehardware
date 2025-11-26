import "./Sobre.css";

function Sobre() {
  return (
    <div className="sobre">
      <img 
        src="https://cdn-icons-png.flaticon.com/512/906/906334.png"
        alt="Foto pessoal"
        className="sobre-img"
      />

      <div className="sobre-texto">
        <h1>Sobre o Projeto</h1>
        <p>
          Este e-commerce foi desenvolvido como projeto React, utilizando JSON
          Server, componentização e boas práticas modernas do desenvolvimento Web.
        </p>

        <h2>Por que uma loja de hardware?</h2>
        <p>
          O público gamer e entusiasta de tecnologia está sempre em busca de componentes
          atualizados e de alta performance. Por isso, escolhi criar uma loja de
          hardwares: um tema que permite explorar imagens chamativas, preços variáveis,
          controle de estoque, detalhes técnicos dos produtos e avaliações dos usuários.
        </p>

        <ul>
          <li>Listagem dinâmica de produtos</li>
          <li>Navegação entre páginas e rotas detalhadas</li>
          <li>Integração com API (JSON Server)</li>
          <li>Organização de dados e boas práticas de UI</li>
        </ul>

        <h2>Desenvolvedor</h2>
        <p className="autor">
          Projeto desenvolvido por <strong>Rafael Mello</strong>  
          
        </p>
      </div>
    </div>
  );
}

export default Sobre;
