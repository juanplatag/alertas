import React, { useState, useEffect, ReactNode } from "react";

//import { getAccessTokenApi } from "../utils/auth";
import { dencrypta } from "../utils/crypto";
import * as userService from "../services/users.services";

const CRMContext = React.createContext([{}, () => {}]);

type Props = {
  children?: ReactNode;
};

const CRMProvider = ({ children }: Props) => {
  // definir el state inicial
  //console.log("definir el state inicial");
  const [auth, guardarAuth] = useState({
    token: "",
    auth: false,
    user: {},
    rol: "",
    user_id: null,
  });

  const checkUserLogin = async () => {
    // console.log(`juan`)
    //const accessToken = await getAccessTokenApi();
    // console.log(`token ${accessToken}`)
    const accessToken = await localStorage.getItem("tokenMuestra");

    if (!accessToken || accessToken === "null") {
      //console.log("hola 1");
      await guardarAuth({
          token: "",
          auth: false,
          user: {},
          rol: "",
          user_id: null,
      });
      await localStorage.removeItem("userMuestra");
      await localStorage.removeItem("tokenMuestra");
    } else {
     // console.log("hola 2");
      const Token2 = await dencrypta(accessToken);
      getUser(Token2);
    }
  };

  const getUser = async (token:string) => {
    try {
      const { data } = await userService.getauth();

      await guardarAuth({
        token: token,
        auth: true,
        user: data,
        rol: data.rol,
        user_id: data.id,
      });
   //   console.log("aut")
   //   console.log(auth.auth)
    } catch (err) {
     // console.log(err);
      await guardarAuth({
        token: "",
        auth: false,
        user: {},
        rol: "",
        user_id: null,
      });
    }
  };

  useEffect(() => {
    //  console.log("checkUserLogin")
    checkUserLogin();
  }, []);

  return (
    <CRMContext.Provider value={[auth, guardarAuth]}>
      {children}
    </CRMContext.Provider>
  );
};

export { CRMContext, CRMProvider };
