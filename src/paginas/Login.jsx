import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  function login() {
    alert("Login realizado!");
    navigate("/perfil");
  }

  return (
    <div>
      <h1>Login</h1>

      <input type="email" placeholder="E-mail" />
      <br /><br />

      <input type="password" placeholder="Senha" />
      <br /><br />

      <button onClick={login}>Entrar</button>

      <br /><br />

      <button onClick={() => navigate("/cadastro")}>
        Cadastrar
      </button>

      <br /><br />

      <button onClick={() => navigate("/alterar")}>
        Alterar Dados
      </button>
    </div>
  );
}
export default Login;





//divisa
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [cpf, setCpf] = useState("");
  const [senha, setSenha] = useState("");

  async function login() {

    const resposta = await fetch("http://localhost:3000/login", {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        cpf,
        senha
      })

    });

    if (resposta.ok) {

      localStorage.setItem("cpf", cpf);

      alert("Login realizado!");

      navigate("/perfil");

    } else {

      alert("CPF ou senha inválidos");

    }

  }

  return (

    <div>

      <h1>Login</h1>

      <input
      type="text"
      placeholder="CPF"
      value={cpf}
      onChange={(e)=>setCpf(e.target.value)}
      />

      <br /><br />

      <input
      type="password"
      placeholder="Senha"
      value={senha}
      onChange={(e)=>setSenha(e.target.value)}
      />

      <br /><br />

      <button onClick={login}>
        Entrar
      </button>

      <br /><br />

      <button onClick={()=>navigate("/cadastro")}>
        Cadastro
      </button>

      <br /><br />

      <button onClick={()=>navigate("/alterar")}>
        Alterar Dados
      </button>

    </div>

  );

}

export default Login;