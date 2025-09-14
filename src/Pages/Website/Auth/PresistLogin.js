import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { User } from "../Contexts/UserContext";
import Loading from "./Loading";
import Cookies from "universal-cookie";

export default function PresistLogin() {
  const [loading, setLoading] = useState(true);
  //, get current user
  const context = useContext(User);
  const token = context.auth.token;
  //,Cookie
  let cookie = new Cookies();
  const getToken = cookie.get("Bearer");
  //, Send refresh token
  useEffect(() => {
    async function refresh() {
      try {
        await axios
          .post("http://127.0.0.1:8000/api/refresh", null, {
            headers: {
              Authorization: "Bearer " + getToken,
            },
          })
          .then((data) => {
            cookie.set("Bearer", data.data.token);
            context.setAuth(() => {
              return {
                userDetails: data.data.user,
                token: data.data.token,
              }
            });
          });
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    }
    !token ? refresh() : setLoading(false);
  }, []);
  return loading ? <Loading /> : <Outlet />;
}