import { BrowserRouter, Routes, Route } from "react-router-dom"
import Dashboard from "./pages/dashboard/Dashboard"
import Chamados from "./pages/chamados/Chamados"
import DetalhesChamado from "./pages/detalheschamado/DetalhesChamado"
import MeuPerfil from "./pages/meuperfil/MeuPerfil"
import SideBar from "./components/sidebar/SideBar"
import NovoChamado from "./pages/novochamado/NovoChamado"
import Home from "./pages/home/Home"
import Footer from "./components/footer/Footer"
import NovoUsuario from "./pages/novousuario/NovoUsuario"
import Login from "./pages/login/Login"


function App() {

  return (
    
    <BrowserRouter>
      <SideBar/>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/dashboard" element={<Dashboard/>}/>
          <Route path="/chamados" element={<Chamados/>}/>
          <Route path="/detalheschamado/:id" element={<DetalhesChamado/>}/>
          <Route path="/perfil" element={<MeuPerfil/>}/>
          <Route path="/novochamado" element={<NovoChamado/>}/>
          <Route path="/novousuario" element={<NovoUsuario/>}/>
          <Route path="/login" element={<Login/>}/>
        </Routes>
      <Footer/>
    </BrowserRouter>
    
  )
}

export default App
