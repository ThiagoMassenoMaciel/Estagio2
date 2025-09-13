//import "./App.css";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/home/Home.jsx";
import Sobre from "./pages/sobre/Sobre.jsx";
import Servicos from "./pages/servicos/Servicos.jsx";
import GaleriaCasos from "./pages/galeriaDeCasos/GaleriaCasos.jsx";
import Blog from "./pages/blog/Blog.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import React from "react";
import "./index.css";
function App() {
  return (
    <>
      <div className=" w-full h-full absolute bg-white">
        <BrowserRouter>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sobre" element={<Sobre />} />
            <Route path="/servicos" element={<Servicos />} />
            <Route path="/galeria" element={<GaleriaCasos />} />
            <Route path="/blog" element={<Blog />} />
          </Routes>
          <Footer />
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;
