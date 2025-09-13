import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const AfterClicked = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  return (
    
    <div>
      <header className="flex justify-between items-center text-black py-1 px-8 md:px-12 bg-white drop-shadow-md sm:px-12">
        <a href="#">
          <img
            src={logo}
            alt="logo"
            className="hover:scale-105 transition-all"
          />
        </a>

        <ul className="hidden md:flex items-center gap-4 text-base">
          <li className="p-1 hover:bg-gray-900 hover:text-white rounded-md transition-all cursor-pointer ">
            <Link onClick={() => AfterClicked()} to="/">
              Home
            </Link>
          </li>
          <li className="p-1 hover:bg-gray-900 hover:text-white rounded-md transition-all cursor-pointer ">
            <Link onClick={() => AfterClicked()} to="/sobre">
              Sobre
            </Link>
          </li>
          <li className="p-1 hover:bg-gray-900 hover:text-white rounded-md transition-all cursor-pointer ">
            <Link onClick={() => AfterClicked()} to="/servicos">
              Serviços
            </Link>
          </li>
          <li className="p-1 hover:bg-gray-900 hover:text-white rounded-md transition-all cursor-pointer ">
            <Link onClick={() => AfterClicked()} to="/galeria">
              Galeria de Casos
            </Link>
          </li>
          <li className="p-1 hover:bg-gray-900 hover:text-white rounded-md transition-all cursor-pointer ">
            <Link onClick={() => AfterClicked()} to="/blog">
              Blog
            </Link>
          </li>
        </ul>
        {/*rounded-md*/}
        <button className="p-2 bg-black text-white hover:bg-gray-600">
          Entrar em contato
        </button>

        <div className="  md:hidden block text-5xl cursor pointer">
          <i
            className="bx bx-menu"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          ></i>
        </div>

        <div
          className={`absolute md:hidden top-14 left-0 w-full bg-white flex flex-col items-center gap-6 text-lg transform transition-transform ${
            isMenuOpen ? "opacity-100" : "opacity-0"
          } `}
          style={{ transition: "transform 0.3s ease, opacity 0.3s ease" }}
        >
          <li className="list-none w-full text-center p-4 hover:bg-gray-900 hover:text-white transition-all cursor-pointer ">
            <Link onClick={() => AfterClicked()} to="/">
              Home
            </Link>
          </li>
          <li className="list-none w-full text-center p-4 hover:bg-gray-900 hover:text-white transition-all cursor-pointer ">
            <Link onClick={() => AfterClicked()} to="/sobre">
              Sobre
            </Link>
          </li>
          <li className="list-none w-full text-center p-4 hover:bg-gray-900 hover:text-white transition-all cursor-pointer ">
            <Link onClick={() => AfterClicked()} to="/servicos">
              Serviços
            </Link>
          </li>
          <li className="list-none w-full text-center p-4 hover:bg-gray-900 hover:text-white transition-all cursor-pointer ">
            <Link onClick={() => AfterClicked()} to="/galeria">
              Galeria de Casos
            </Link>
          </li>
          <li className="list-none w-full text-center p-4 hover:bg-gray-900 hover:text-white transition-all cursor-pointer ">
            <Link onClick={() => AfterClicked()} to="/blog">
              Blog
            </Link>
          </li>
        </div>
      </header>
    </div>
  );
};

export default Header;
