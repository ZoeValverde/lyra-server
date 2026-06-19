import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "../pages/Home.jsx";
import { PoliticsAndServices } from "../pages/PoliticsAndServices.jsx";
import { Login } from "../pages/Login.jsx";
import { NotFound } from "../pages/NotFound.jsx";
import { Register } from "../pages/Register.jsx";
import { Dashboard } from "../pages/Dashboard.jsx";
import { Header } from "../components/Header.jsx";

const RouterApp = () => {
  return (
    <BrowserRouter>
        <Header/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/mi-perfil" element={<Dashboard/>}/>
        <Route path="/politics-and-service" element={<PoliticsAndServices/>}/>
        <Route path="*" element={<NotFound/>}/>
    </Routes>
    </BrowserRouter>
  )
};

export {RouterApp}