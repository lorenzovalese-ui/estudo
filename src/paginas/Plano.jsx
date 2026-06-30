import { useNavigate } from "react-router-dom";

function Plano() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Planos</h1>

      <div>
        <h2>Plano Bronze</h2>
        <h3>R$120,00</h3>
        <p>Acesso aos treinos.</p>

        <button>Escolher</button>
      </div>

      <br />

      <div>
        <h2>Plano Ouro</h2>
        <h3>R$200,00</h3>
        <p>Acesso completo + acompanhamento.</p>

        <button>Escolher</button>
      </div>

      <br />

      <button onClick={() => navigate("/")}>
        Voltar
      </button>
    </div>
  );
}

export default Plano;


//divisao
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Plano() {

  const navigate = useNavigate();

  const [planos, setPlanos] = useState([]);

  useEffect(() => {

    listarPlanos();

  }, []);

  async function listarPlanos() {

    const resposta = await fetch("http://localhost:3000/planos");

    const dados = await resposta.json();

    setPlanos(dados);

  }

  async function escolherPlano(id) {

    const cpf = localStorage.getItem("cpf");

    const resposta = await fetch(`http://localhost:3000/planos/${cpf}`, {

      method: "PUT",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        id_plano: id
      })

    });

    if (resposta.ok) {

      alert("Plano atualizado!");

    }

  }

  return (

    <div>

      <h1>Planos</h1>

      {planos.map((plano) => (

        <div key={plano.id_plano}>

          <h2>{plano.nome}</h2>

          <p>Valor: R$ {plano.valor}</p>

          <p>{plano.descricao}</p>

          <button onClick={() => escolherPlano(plano.id_plano)}>
            Escolher
          </button>

          <hr />

        </div>

      ))}

      <button onClick={() => navigate("/perfil")}>
        Voltar
      </button>

    </div>

  );

}

export default Plano;