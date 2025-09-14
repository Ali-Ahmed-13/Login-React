import { useContext, useState } from "react";
import Header from "../../../Components/Header/Header";
import { User } from "../Contexts/UserContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Cookies from "universal-cookie";
export default function SignUp() {
  let [name, setName] = useState("");
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let [passwordR, setPasswordR] = useState("");
  let [emailErorr, setEmailErrorr] = useState(false);
  let [accept, setAccept] = useState(false);

  let cookie = new Cookies();
  let userNow = useContext(User);
  let nav = useNavigate();
  async function Submit(e) {
    e.preventDefault();
    setAccept(true);
    try {
      let res = await axios.post(`http://127.0.0.1:8000/api/register`, {
        name: name,
        email: email,
        password: password,
        password_confirmation: passwordR,
      });
      let token = res.data.data.token;
      let userDetails = res.data.data.user;
      const tokenCookie = cookie.set("Bearer", token);
      userNow.setAuth({ token, userDetails });
      nav("/dashboard");
    } catch (err) {
      if (err.response.status === 422) {
        setEmailErrorr(true);
      }
      setAccept(true);
    }
  }
  return (
    <div>
      {" "}
      <Header />
      <div className="parent d-fl-al-c">
        <div className="login">
          <form style={{ width: "430px" }} onSubmit={Submit}>
            <label htmlFor="name">Name: </label>
            <input
              id="name"
              type="text"
              placeholder="Name....."
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            {name.length < 2 && accept && (
              <p className="eror">Name must be more than 2 char</p>
            )}
            <label htmlFor="email">Email: </label>
            <input
              id="email"
              type="email"
              placeholder="Email..."
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {emailErorr  && accept && (
              <p className="eror">Email is already been taken</p>
            )}
            <label htmlFor="password">Password: </label>
            <input
              id="password"
              type="password"
              placeholder="Password..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {password.length < 8 && accept && (
              <p className="eror">Password must be more than 8 char</p>
            )}
            <label htmlFor="repeat-password">Repeat password: </label>
            <input
              id="repeat-password"
              type="password"
              placeholder="Repeat password..."
              value={passwordR}
              onChange={(e) => setPasswordR(e.target.value)}
            />
            {passwordR !== password && accept && (
              <p className="eror">Password doesn't match</p>
            )}
            <div className="t-center register">
              <button type="submit">Register</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}