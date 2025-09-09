//import { jwtDecode } from "jwt-decode";
import { dencrypta } from "./crypto";
import * as userService from '../services/users.services';

const getAccessTokenApi = async (): Promise<string | null> => {

  const token = await localStorage.getItem("tokenMuestra");

  //console.log(`token2 ${token}`)

  if (!token || token === "null") {
    return "";
  }
  const accessToken = await dencrypta(token);

  const tokenFinal = await willExpireToken(accessToken)

  return tokenFinal
};

async function willExpireToken(token: string): any {
  try {
    const  { data } = await userService.getauth()
   // console.log(data)
    return token;
  } catch (err) {
    console.log(err)
    return ""
  }
}

export { getAccessTokenApi };
