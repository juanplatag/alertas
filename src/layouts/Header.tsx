import { useContext, useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { CRMContext } from "../context/CRMContext";
import { dencrypta } from "../utils/crypto";
//import { ButtonToggleMenu } from '../components/ButtonToggleMenu/ButtonToggleMenu';
import { ButtonToggleMenu } from '../components/ButtonToggleMenu/ButtonToggleMenu';
//import * as JuntasService from "../services/juntas.services";

//const urlImages = "http://localhost:8000/images/"
const urlImages = "https://admin.monicomu.com/images/"

export const Header = () => {
  const navigate = useNavigate();
  const [auth, guardarAuth] = useContext<any>(CRMContext);
  const [isOpen, setIsOpen] = useState(false);
  const [nombre, setNombre] = useState("");
  const [imagenheader, setImagenHeader] = useState("");

  

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const cerrarSesion = async () => {
    await guardarAuth({
      token: "",
      auth: false,
      user: {},
      rol: "",
      user_id: null,
    });
    await localStorage.removeItem("userMuestra");
    await localStorage.removeItem("tokenMuestra");
    navigate("/login");
  };

  const consultarAPI = async () => {
    try {
      const user = await localStorage.getItem("userMuestra");
      const usuario = await dencrypta(user);
      const data = JSON.parse(usuario);
      await setNombre(data.name);
      /*if (auth.imagen_header){
        const url = urlImages + auth.imagen_header
        await setImagenHeader(url);
      }else{
        await setImagenHeader("/assets/images/desktop-dark2.png");
      }*/
    } catch (error: any) {
      await setImagenHeader("");
    }
  };

  useEffect(() => {
    consultarAPI();
  }, []);

  return (
    <>
      <header className="app-header flex items-center px-4 gap-3.5">
        {/* Sidenav Menu Toggle Button */}
        {/*<button id="button-toggle-menu" className="nav-link p-2">
          <span className="sr-only">Menu Toggle Button</span>
          <span className="flex items-center justify-center">
            <i className="ri-menu-2-fill text-2xl" />
          </span>
        </button>*/}
        <ButtonToggleMenu />

        {/* Light Logo */}
        <div className="flex items-center">
          {/*<img src={imagenheader} className="h-16 w-80 rounded"/> */}
          <h1 className="text-2xl">{auth.nombre_junta}</h1>
        </div>

        <div className="relative ms-auto"></div>

        <div className="relative lg:flex hidden"></div>

        <div className="relative lg:flex hidden"></div>

        <div className="flex"></div>

       {/*
        <div className="lg:flex hidden">
          <button id="light-dark-mode" type="button" className="nav-link p-2">
            <span className="sr-only">Light/Dark Mode</span>
            <span className="flex items-center justify-center">
              <i className="ri-moon-line text-2xl block dark:hidden" />
              <i className="ri-sun-line text-2xl hidden dark:block" />
            </span>
          </button>
        </div>
       */}

        <div className="md:flex hidden"></div>
        {/* Plata Profile Dropdown Button */}
        <div className="relative">
          <button
            onClick={toggleDropdown}
            type="button"
            className="nav-link flex items-center gap-2.5 px-3 bg-black/5 border-x border-black/10"
          >
            <img
              src="/assets/images/users/avatar-1.png"
              alt="user-image"
              className="rounded-full h-8"
            />
            <span className="md:flex flex-col gap-0.5 text-start">
              {/*<h5 className="text-sm">{nombre}</h5> */}
              <span className="text-xs">{nombre}</span>
            </span>
          </button>
          {isOpen && (
            <div className="w-44 z-50 transition-all duration-300 bg-white shadow-lg border rounded-lg py-2 border-gray-200 dark:border-gray-700 dark:bg-gray-800 absolute open">
              {/* item*/}
              <h6 className="flex items-center py-2 px-3 text-xs text-gray-800 dark:text-gray-400"></h6>
              <a
                onClick={() => cerrarSesion()}
                className="flex items-center gap-2 py-1.5 px-4 text-sm text-gray-800 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-300"
              >
                <i className="ri-logout-box-line text-lg align-middle" />
                <span>Cerrar sesión</span>
              </a>
            </div>
          )}
        </div>
      </header>
    </>
  );
};
