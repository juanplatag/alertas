import { lazy, Suspense, useContext } from "react";
import {   HashRouter,Routes, BrowserRouter, Route } from "react-router-dom";

import { ToastContainer } from "react-toastify";
//import PublicRoute from './router/PublicRoute';
import { CRMContext, CRMProvider } from "./context/CRMContext";
import Spinners from "./components/Spinners";
import Main from "./layouts/Main";
import PrivateRoute from "./router/PrivateRoute";
import PublicRoute from "./router/PublicRoute";


//import PublicRoute from "./router/PublicRoute";
const Metrica = lazy(() => import('./pages/Metrica/Metrica'));
const Tipologia = lazy(() => import('./pages/Tipologia/Tipologia'));
const Alertas = lazy(() => import('./pages/Alertas/Alertas'));
const Users = lazy(() => import('./pages/Users/Users'));
const Login = lazy(() => import('./pages/Login/Login'));


import { ThemeProvider } from './context/ThemeContext';



function App() {
  const [auth, guardarAuth] = useContext(CRMContext);

  return (
    <>
      <Suspense
        fallback={
          <>
            <Spinners />
          </>
        }
      >
        <ThemeProvider>
        <CRMProvider value={[auth, guardarAuth]}>
          <ToastContainer />
          <HashRouter>
            <Routes>
          

              <Route path="/" element={<PrivateRoute />}>
                <Route element={<Main />}>

                  <Route index element={<Alertas />} />
                  <Route path="/metrica" element={<Metrica />} />
                  <Route path="/tipologia" element={<Tipologia />} />
                  <Route path="/usuarios" element={<Users />} />
                </Route>
              </Route>

            
             <Route path="/login" element={<PublicRoute />}>
                <Route path="/login" element={<Login />} />
             </Route> 
        
    


            </Routes>
          </HashRouter>
        </CRMProvider>
        </ThemeProvider>
      </Suspense>
    </>
  );
}

export default App;
