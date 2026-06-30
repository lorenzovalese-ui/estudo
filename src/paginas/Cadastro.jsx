import { useState } from "react";

function Cadastro() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [cpf, setCpf] = useState("");
  const [telefone, setTelefone] = useState("");
  const [senha, setSenha] = useState("");

  function cadastrar() {
    alert("Usuário cadastrado!");
  }

  return (
    <div>
      <h1>Cadastro</h1>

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

      <button onClick={cadastrar}>
        Cadastrar
      </button>
    </div>
  );
}

export default Cadastro;





//divisa
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Cadastro(){

const navigate=useNavigate();

const[nome,setNome]=useState("");
const[email,setEmail]=useState("");
const[cpf,setCpf]=useState("");
const[telefone,setTelefone]=useState("");
const[senha,setSenha]=useState("");
const[id_professor,setProfessor]=useState("");
const[id_treino,setTreino]=useState("");

async function cadastrar(){

const usuario={

nome,
email,
cpf,
telefone,
senha,
id_professor,
id_treino

};

const resposta=await fetch("http://localhost:3000/usuarios",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(usuario)

});

if(resposta.ok){

alert("Usuário cadastrado!");

navigate("/login");

}else{

alert("Erro ao cadastrar");

}

}

return(

<div>

<h1>Cadastro</h1>

<input
type="text"
placeholder="Nome"
value={nome}
onChange={(e)=>setNome(e.target.value)}
/>

<br /><br />

<input
type="email"
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<br /><br />

<input
type="text"
placeholder="CPF"
value={cpf}
onChange={(e)=>setCpf(e.target.value)}
/>

<br /><br />

<input
type="text"
placeholder="Telefone"
value={telefone}
onChange={(e)=>setTelefone(e.target.value)}
/>

<br /><br />

<input
type="password"
placeholder="Senha"
value={senha}
onChange={(e)=>setSenha(e.target.value)}
/>

<br /><br />

<input
type="number"
placeholder="ID Professor"
value={id_professor}
onChange={(e)=>setProfessor(e.target.value)}
/>

<br /><br />

<input
type="number"
placeholder="ID Treino"
value={id_treino}
onChange={(e)=>setTreino(e.target.value)}
/>

<br /><br />

<button onClick={cadastrar}>
Cadastrar
</button>

<br /><br />

<button onClick={()=>navigate("/")}>
Voltar
</button>

</div>

);

}

export default Cadastro;