import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { User } from "../../Website/Contexts/UserContext";

export default function Products() {
  const [products, setproducts] = useState([]);
  const [runUseEffect, setRun] = useState([]);
  const context = useContext(User);
  const token = context.auth.token;
  //, get products
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/product/show", {
        headers: {
          Accept: "application/json",
          Authorization: "Bearer " + token,
        },
      })
      .then((data) => setproducts(data.data))
      .catch((err) => console.log(err))
  }, [runUseEffect]);
  async function deleteProduct(id) {
    try {
      let res = await axios.delete(
        `http://127.0.0.1:8000/api/product/delete/${id}`,
        {
          headers: {
            Authorization: "Bearer " + token,
          },
        }
      );
      if (res.status === 200) {
        setRun((prev) => prev + 1);
      }
    } catch (err) {
      console.log(err);
    }
  }

  let showData = products.map((product, index) => {
    return (
      <tr key={index}>
        <td>{index + 1}</td>
        <td>{product.title}</td>
        <td>{product.description}</td>
        <td>
          <Link to={`${product.id}`}>
            <i className="fa-solid fa-pen-to-square"></i>
          </Link>
          <i
            className="fa-solid fa-trash"
            onClick={() => deleteProduct(product.id)}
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
            <th>Title</th>
            <th>Description</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>{showData}</tbody>
      </table>
    </div>
  );
}
