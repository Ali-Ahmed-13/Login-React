import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { User } from "../../Website/Contexts/UserContext";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [runUseEffect, setRun] = useState([]);
  const context = useContext(User);
  const token = context.auth.token;
  //, get users
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/user/show", {
        headers: {
          Accept: "application/json",
          Authorization: "Bearer " + token,
        },
      })
      .then((data) => setUsers(data.data));
  }, [runUseEffect]);
  async function deleteUser(id) {
    try {
      let res = await axios.delete(
        `http://127.0.0.1:8000/api/user/delete/${id}`,
        {
          headers: {
            Authorization: "Bearer " + token,
          },
        }
      );
      if (res.status === 200) {
        setRun((prev) => prev + 1);
      }
    } catch {
      console.log(`none`);
    }
  }

  let showData = users.map((user, index) => {
    return (
      <tr key={index}>
        <td>{index + 1}</td>
        <td>{user.name}</td>
        <td>{user.email}</td>
        <td>
          <Link to={`${user.id}`}>
            <i className="fa-solid fa-pen-to-square"></i>
          </Link>
          <i
            className="fa-solid fa-trash"
            onClick={() => deleteUser(user.id)}
          ></i>
        </td>
      </tr>
    );
  });
  return (
    <div id="table-parent">
      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>User</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>{showData}</tbody>
      </table>
    </div>
  );
}
