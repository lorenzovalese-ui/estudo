import { useState } from "react";

function AlterarUsuario() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [cpf, setCpf] = useState("");
  const [telefone, setTelefone] = useState("");
  const [senha, setSenha] = useState("");

  function alterar() {
    alert("Dados alterados!");
  }

  return (
    <div>
      <h1>Alterar Usuário</h1>

      <input type="text" placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} />
      <br /><br />

      <input type="email" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} />
      <br /><br />

      <input type="text" placeholder="CPF" value={cpf} onChange={(e) => setCpf(e.target.value)} />
      <br /><br />

      <input type="text" placeholder="Telefone" value={telefone} onChange={(e) => setTelefone(e.target.value)} />
      <br /><br />

      <input type="password" placeholder="Senha" value={senha} onChange={(e) => setSenha(e.target.value)} />
      <br /><br />

      <button onClick={alterar}>
        Salvar Alterações
      </button>
    </div>
  );
}



//divisa
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AlterarUsuario() {

  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [senha, setSenha] = useState("");

  useEffect(() => {

    carregar();

  }, []);

  async function carregar() {

    const cpf = localStorage.getItem("cpf");

    const resposta = await fetch(`http://localhost:3000/usuarios/${cpf}`);

    const dados = await resposta.json();

    setNome(dados.nome);
    setEmail(dados.email);
    setTelefone(dados.telefone);

  }

  async function alterar() {

    const cpf = localStorage.getItem("cpf");

    const resposta = await fetch(`http://localhost:3000/usuarios/${cpf}`, {

      method: "PUT",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({

        nome,
        email,
        telefone,
        senha

      })

    });

    if (resposta.ok) {

      alert("Dados alterados!");

      navigate("/perfil");

    }

  }

  return (

    <div>

      <h1>Alterar Usuário</h1>

      <input
      value={nome}
      onChange={(e)=>setNome(e.target.value)}
      placeholder="Nome"
      />

      <br /><br />

      <input
      value={email}
      onChange={(e)=>setEmail(e.target.value)}
      placeholder="Email"
      />

      <br /><br />

      <input
      value={telefone}
      onChange={(e)=>setTelefone(e.target.value)}
      placeholder="Telefone"
      />

      <br /><br />

      <input
      type="password"
      value={senha}
      onChange={(e)=>setSenha(e.target.value)}
      placeholder="Nova senha"
      />

      <br /><br />

      <button onClick={alterar}>
        Salvar
      </button>

    </div>

  );

}

export default AlterarUsuario;