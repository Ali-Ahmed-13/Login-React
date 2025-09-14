import { useContext, useState } from "react";
import Header from "../../../Components/Header/Header";
import { User } from "../Contexts/UserContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Cookies from "universal-cookie";
export default function SignUp() {
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let [erorr, setErorr] = useState(false);
  let [accept, setAccept] = useState(false);
  //? get navigate
  let nav = useNavigate();

  //, Cookie
  let cookie = new Cookies();
  //! get user context
  let userNow = useContext(User);

  //, submit function
  async function Submit(e) {
    e.preventDefault();
    setAccept(true);
    try {
      let res = await axios.post(`http://127.0.0.1:8000/api/login`, {
        email: email,
        password: password,
      });
      let token = res.data.data.token;
      let userDetails = res.data.data.user;
      cookie.set("Bearer", token);
      userNow.setAuth({ token, userDetails });
      nav("/dashboard");
    } catch (err) {
      if (err.response.status === 422 || err.response.status === 401) {
        setErorr(true);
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
            <label htmlFor="email">Email: </label>
            <input
              id="email"
              type="email"
              placeholder="Email..."
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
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

            {erorr && accept && (
              <p className="eror">Wrong Password or Email </p>
            )}
            <div className="t-center register">
              <button type="submit">Login</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
