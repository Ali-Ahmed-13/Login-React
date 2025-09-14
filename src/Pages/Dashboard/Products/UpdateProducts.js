import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { User } from "../../Website/Contexts/UserContext";
import "./Products.css";
export default function SignUp() {
  let [title, setTitle] = useState("");
  let [description, setDescription] = useState("");
  let [image, setImage] = useState();
  let [accept, setAccept] = useState(false);
  let context = useContext(User);
  let token = context.auth.token;
  let nav = useNavigate();
  let id = window.location.pathname.split("/").slice(-1)[0];
  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/product/showbyid/${id}`, {
        headers: {
          Accept: "application/json",
          Authorization: "Bearer " + token,
        },
      })
      .then((data) => {
        setTitle(data.data[0].title);
        setDescription(data.data[0].description);
      })
      .catch((err) => console.log(err))
  }, []);
  async function Submit(e) {
    e.preventDefault();
    setAccept(true);
    try {
      let formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("image", image);
      let res = await axios.post(
        `http://127.0.0.1:8000/api/product/update/${id}`,
        formData,
        {
          headers: {
            Authorization: "Bearer " + token,
          },
        }
      );
      nav("/dashboard/products");
    } catch (err) {
      console.log(err);
      setAccept(true);
    }
  }
  return (
    <div>
      <div>
        <div>
          <form
            onSubmit={Submit}
            style={{
              display: "flex",
              justifyContent: "center",
              flexDirection: "column",
            }}
          >
            <label htmlFor="name">title: </label>
            <input
              id="name"
              type="text"
              placeholder="title....."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            {title.length < 2 && accept && (
              <p classtitle="eror">title must be more than 2 char</p>
            )}
            <label htmlFor="description">description: </label>
            <input
              id="description"
              type="text"
              placeholder="description..."
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <label htmlFor="image">Image: </label>
            <input
              id="image"
              type="file"
              placeholder="Upload Your Img..."
              onChange={(e) => setImage(e.target.files.item(0))}
            />
            <div
              classtitle="t-center register"
              style={{ display: "grid", justifyContent: "center" }}
            >
              <button className="btn" type="submit">
                Update Product
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
