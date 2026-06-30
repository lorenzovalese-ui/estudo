import { useNavigate } from "react-router-dom";

function Treinos() {
  const navigate = useNavigate();

  const treinos = [
    {
      id: 1,
      nome: "Peito e Tríceps",
      descricao: "Supino, Crucifixo, Tríceps Pulley e Tríceps Francês."
    },
    {
      id: 2,
      nome: "Costas e Bíceps",
      descricao: "Puxada Frontal, Remada, Rosca Direta e Rosca Martelo."
    },
    {
      id: 3,
      nome: "Pernas",
      descricao: "Agachamento, Leg Press, Mesa Flexora e Panturrilha."
    },
    {
      id: 4,
      nome: "Ombro",
      descricao: "Desenvolvimento, Elevação Lateral e Elevação Frontal."
    }
  ];

  return (
    <div>
      <h1>Meus Treinos</h1>

      {treinos.map((treino) => (
        <div
          key={treino.id}
          style={{
            border: "1px solid #000",
            padding: "10px",
            marginBottom: "10px"
          }}
        >
          <h3>{treino.nome}</h3>
          <p>{treino.descricao}</p>
        </div>
      ))}

      <button onClick={() => navigate("/perfil")}>
        Voltar ao Perfil
      </button>
    </div>
  );
}

export default Treinos;




//divisao
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Treinos() {

  const navigate = useNavigate();

  const [treino, setTreino] = useState({});

  useEffect(() => {
    carregarTreino();
  }, []);

  async function carregarTreino() {

    const cpf = localStorage.getItem("cpf");

    const resposta = await fetch(`http://localhost:3000/treinos/${cpf}`);

    const dados = await resposta.json();

    setTreino(dados);

  }

  return (

    <div>

      <h1>Meu Treino</h1>

      <p><b>Aluno:</b> {treino.nome}</p>

      <p><b>CPF:</b> {treino.cpf}</p>

      <p><b>Professor:</b> {treino.professor}</p>

      <p><b>Treino:</b> {treino.nome_treino}</p>

      <textarea
        rows="10"
        cols="50"
        value={treino.descricao || ""}
        readOnly
      />

      <br /><br />

      <button onClick={() => navigate("/perfil")}>
        Perfil
      </button>

    </div>

  );

}

export default Treinos;