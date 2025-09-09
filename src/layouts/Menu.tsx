/* eslint-disable no-case-declarations */
import { useContext, useEffect, useState } from "react";
import { useNavigate, Link, NavLink } from "react-router-dom";
import { CRMContext } from "../context/CRMContext";
import { useTheme } from '../context/ThemeContext';
/*
const links = [
  {
    name: "Dashboard",
    href: "/",
    icon: "ri-home-4-line",
    sec: 1,
  },
  {
    name: "Solicitudes",
    href: "/solicitud",
    icon: "ri-survey-line",
    sec: 2,
  },
  {
    name: "Cheques",
    href: "/cheques",
    icon: "ri-survey-line",
    sec: 3,
  },
  {
    name: "Historial",
    href: "/historial",
    icon: "ri-bar-chart-line",
    sec: 4,
  },
  {
    name: "Usuarios",
    href: "/users",
    icon: "ri-shield-user-line",
    sec: 5,
  },
  {
    name: "Junta comunal",
    href: "/junta",
    icon: "ri-stack-line",
    sec: 6,
  },
  {
    name: "Comunidades",
    href: "/Comunidades",
    icon: "ri-flag-2-line",
    sec: 7,
  },
  {
    name: "Tipo de petición",
    href: "/tipopeticion",
    icon: "ri-survey-line",
    sec: 8,
  },
  {
    name: "Padrón",
    href: "/padron",
    icon: "ri-survey-line",
    sec: 9,
  },
];
*/


const links = [
 
  {
    name: "Alertas",
    href: "/",
    icon: "ri-shield-user-line",
    sec: 1,
  },
  {
    name: "Tipología",
    href: "/tipologia",
    icon: "ri-stack-line",
    sec: 2,
  },

  {
    name: "Métrica",
    href: "/metrica",
    icon: "ri-stack-line",
    sec: 3,
  },

 {
    name: "Usuarios",
    href: "/usuarios",
    icon: "ri-stack-line",
    sec: 4,
  },

];

export const Menu = () => {
  const navigate = useNavigate();
  const [response, setResponse] = useState([]);
  const [auth, guardarAuth] = useContext<any>(CRMContext);
  const { toggleMenuMan } = useTheme();

  const consultarAPI = async () => {
    // console.log(auth.rol)
    switch (auth.rol) {
      case "Admin":
        await setResponse(links);
        navigate("/");
        break;
      case "Supervisor":
        let result2 = links.filter((obj) => {
          return obj.sec == 9;
        });
        await setResponse(result2);
        navigate("/encuesta");
        break;
      case "Encuestador":
        let result3 = links.filter((obj) => {
          return obj.sec == 9;
        });
        await setResponse(result3);
        navigate("/encuesta");
        break;
      default:
        let result4 = links.filter((obj) => {
          return obj.sec == 1 || obj.sec == 2 || obj.sec == 3 || obj.sec == 10 || obj.sec == 11;
        });
        await setResponse(result4);
        break;
    }
  };

  

  useEffect(() => {
    consultarAPI();
  }, []);

  return (
    <>
      <div id="menuval" className="app-menu">
        {/* App Logo */}
        <a href="#" className="logo-box">
          {/* Light Logo */}
          <div className="logo-light">
            <img src="assets/images/logo.png" className="h-16 w-40 rounded" />
            <img
              src="assets/images/logo-sm.png"
              className="logo-sm h-[22px]"
              alt="Small logo"
            />
          </div>
          {/* Dark Logo */}
          <div className="logo-dark">
            <img src="assets/images/logo.png" className="h-16 w-40 rounded" />
            <img
              src="assets/images/logo-sm.png"
              className="logo-sm h-[22px]"
              alt="Small logo"
            />
          </div>
        </a>
        {/* Sidenav Menu Toggle Button */}
        <button
          id="button-hover-toggle"
          className="absolute top-5 end-2 rounded-full p-1.5 z-50"
        >
          <span className="sr-only">Menu Toggle Button</span>
          <i className="ri-checkbox-blank-circle-line text-xl" />
        </button>
        {/*- Menu */}
        <div className="scrollbar" data-simplebar="">
          <ul className="menu" data-fc-type="accordion">
            <li className="menu-title">Menu</li>
            {response.map((x) => {
              const LinIcon = x.icon;
              return (
                <li className="menu-item" key={x.name}  >
                  <Link to={x.href} className="menu-link" onClick={toggleMenuMan}>
                    <span className="menu-icon">
                      <i className={LinIcon} />
                    </span>
                    <span className="menu-text"> {x.name} </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
};
