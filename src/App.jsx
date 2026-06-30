import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./paginas/Home";
import Login from "./paginas/Login";
import Cadastro from "./paginas/Cadastro";
import Perfil from "./paginas/Perfil";
import Plano from "./paginas/Plano";
import Treinos from "./paginas/Treinos";
import AlterarUsuario from "./paginas/AlterarUsuario";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/plano" element={<Plano />} />
        <Route path="/treinos" element={<Treinos />} />
        <Route path="/alterar" element={<AlterarUsuario />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;



//divisao
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./paginas/Home";
import Login from "./paginas/Login";
import Cadastro from "./paginas/Cadastro";
import Perfil from "./paginas/Perfil";
import Plano from "./paginas/Plano";
import Treinos from "./paginas/Treinos";
import AlterarUsuario from "./paginas/AlterarUsuario";
import Usuarios from "./paginas/usuarios";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/cadastro" element={<Cadastro />} />

        <Route path="/perfil" element={<Perfil />} />

        <Route path="/plano" element={<Plano />} />

        <Route path="/treinos" element={<Treinos />} />

        <Route path="/alterar" element={<AlterarUsuario />} />

        <Route path="/usuarios" element={<Usuarios />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;