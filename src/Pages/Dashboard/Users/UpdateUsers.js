import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { User } from "../../Website/Contexts/UserContext";
import axios from "axios";

export default function UpdateUser() {
  let [name, setName] = useState("");
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let [passwordR, setPasswordR] = useState("");
  let [emailErorr, setEmailErrorr] = useState(false);
  let [accept, setAccept] = useState(false);

  let context = useContext(User);
  let token = context.auth.token;
  let nav = useNavigate();

  let id = window.location.pathname.split("/").slice(-1)[0];
  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/user/showbyid/${id}`, {
      headers: {
        Authorization: "Bearer " + token,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setName(data[0].name);
        setEmail(data[0].email);
      });
  }, []);

  async function Submit(e) {
    e.preventDefault();
    setAccept(true);
    try {
      let res = await axios.post(
        `http://127.0.0.1:8000/api/user/update/${id}`,
        {
          name: name,
          email: email,
          password: password,
          password_confirmation: passwordR,
        },
        {
          headers: {
            Authorization: "Bearer " + token,
          },
        }
      );
      nav("/dashboard/users");
    } catch (err) {
      if (err.response.status === 422) {
        setEmailErrorr(true);
      }
      console.log(err);
      setAccept(true);
    }
  }

  return (
    <>
      <h1 className="text-red-900">Update User</h1>
      <div>
        <div>
          <form onSubmit={Submit}>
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
            {emailErorr && accept && (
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
              <button className="btn" type="submit">
                Update User
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
