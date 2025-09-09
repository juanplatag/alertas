import {Outlet} from 'react-router-dom';
import {Header} from "./Header"
import { Menu } from "./Menu"

//import { Menu,Header } from './components';

const Main = () => {

  return (
    <>
    <div className="flex wrapper">
    {/* Sidenav Menu */}
      <Menu/>
    {/* Sidenav Menu End  */}
    {/* ============================================================== */}
    {/* Start Page Content here */}
    {/* ============================================================== */}
    <div className="page-content">
      {/* Topbar Start */}
      <Header/>
      <main className="p-6">
  {/* Page Title Start */}
  <div className="flex justify-between items-center mb-0">
  
  </div>
  <Outlet/>
  {/* Page Title End */}
</main>

    </div>
    {/* ============================================================== */}
    {/* End Page content */}
    {/* ============================================================== */}
  </div>
  {/* Theme Settings Offcanvas */}

    </>
    );
  }
  
  export default Main;
