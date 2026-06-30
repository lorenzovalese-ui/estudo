import { useNavigate } from "react-router-dom";

function Perfil() {
  const navigate = useNavigate();

  function excluirConta() {
    alert("Conta excluída!");
    navigate("/");
  }

  return (
    <div>
      <h1>Perfil</h1>

      <button onClick={() => navigate("/alterar")}>
        Alterar Dados
      </button>

      <br /><br />

      <button onClick={excluirConta}>
        Excluir Conta
      </button>

      <br /><br />

      <button onClick={() => navigate("/treinos")}>
        Meus Treinos
      </button>
    </div>
  );
}

export default Perfil;





//divisao
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Perfil() {

  const navigate = useNavigate();

  const [usuario, setUsuario] = useState({});

  useEffect(() => {

    buscarPerfil();

  }, []);

  async function buscarPerfil() {

    const cpf = localStorage.getItem("cpf");

    const resposta = await fetch(`http://localhost:3000/usuarios/${cpf}`);

    const dados = await resposta.json();

    setUsuario(dados);

  }

  async function excluirConta() {

    if (!window.confirm("Deseja excluir sua conta?")) return;

    const cpf = localStorage.getItem("cpf");

    const resposta = await fetch(`http://localhost:3000/usuarios/${cpf}`, {

      method: "DELETE"

    });

    if (resposta.ok) {

      alert("Conta excluída!");

      localStorage.removeItem("cpf");

      navigate("/");

    }

  }

  return (

    <div>

      <h1>Meu Perfil</h1>

      <p><b>Nome:</b> {usuario.nome}</p>

      <p><b>Email:</b> {usuario.email}</p>

      <p><b>CPF:</b> {usuario.cpf}</p>

      <p><b>Telefone:</b> {usuario.telefone}</p>

      <button onClick={() => navigate("/alterar")}>
        Alterar Dados
      </button>

      <br /><br />

      <button onClick={() => navigate("/treinos")}>
        Meus Treinos
      </button>

      <br /><br />

      <button onClick={() => navigate("/plano")}>
        Planos
      </button>

      <br /><br />

      <button onClick={() => navigate("/usuarios")}>
        Usuários
      </button>

      <br /><br />

      <button onClick={excluirConta}>
        Excluir Conta
      </button>

    </div>

  );

}

export default Perfil;