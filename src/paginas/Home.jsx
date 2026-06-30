import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Academia</h1>

      <button onClick={() => navigate("/login")}>
        Login
      </button>

      <br /><br />

      <button onClick={() => navigate("/plano")}>
        Ver Planos
      </button>
    </div>
  );
}

export default Home;




//divisa
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Academia Fitness</h1>
      <h3>Bem-vindo ao sistema</h3>

      <button onClick={() => navigate("/login")}>
        Entrar
      </button>

      <br /><br />

      <button onClick={() => navigate("/cadastro")}>
        Cadastrar
      </button>

      <br /><br />

      <button onClick={() => navigate("/plano")}>
        Ver Planos
      </button>
    </div>
  );
}

export default Home;