import { useState } from "react";

function AlterarUsuario() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [cpf, setCpf] = useState("");
  const [telefone, setTelefone] = useState("");
  const [senha, setSenha] = useState("");

  function alterar() {
    alert("Usuário alterado!");
  }

  return (
    <div>
      <h1>Alterar Usuário</h1>

      <input
        type="text"
        placeholder="Nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />
      <br /><br />

      <input
        type="email"
        placeholder="E-mail"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <input
        type="text"
        placeholder="CPF"
        value={cpf}
        onChange={(e) => setCpf(e.target.value)}
      />
      <br /><br />

      <input
        type="text"
        placeholder="Telefone"
        value={telefone}
        onChange={(e) => setTelefone(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Senha"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
      />
      <br /><br />

      <button onClick={alterar}>
        Salvar Alterações
      </button>
    </div>
  );
}

export default AlterarUsuario;


//divisa
import { useEffect, useState } from "react";

function Usuarios() {

  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {

    listar();

  }, []);

  async function listar() {

    const resposta = await fetch("http://localhost:3000/usuarios");

    const dados = await resposta.json();

    setUsuarios(dados);

  }

  return (

    <div>

      <h1>Usuários</h1>

      <table border="1">

        <thead>

          <tr>

            <th>Nome</th>

            <th>Email</th>

            <th>CPF</th>

            <th>Telefone</th>

          </tr>

        </thead>

        <tbody>

          {usuarios.map((usuario) => (

            <tr key={usuario.cpf}>

              <td>{usuario.nome}</td>

              <td>{usuario.email}</td>

              <td>{usuario.cpf}</td>

              <td>{usuario.telefone}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export default Usuarios;