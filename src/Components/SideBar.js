import { NavLink } from "react-router-dom";

export default function TopBar() {
  // Add active class to the clicked item has class name "item-link"
  const active = (e) => {
    let items = document.querySelectorAll(".item-link");
    items.forEach((item) => {
      item.classList.remove("active");
    });
    e.target.classList.add("active");
  }
  return (
    <div className="side-bar">
      <NavLink
        to="/dashboard/users"
        className="item-link"
      >
        <i className="fa-solid fa-users"></i> Users
      </NavLink>
      <NavLink
        to="/dashboard/user/create"
        className="item-link"
      >
        <i className="fa-solid fa-user-plus"></i> New User
      </NavLink>
      <NavLink
        to="/dashboard/products"
        className="item-link"
      >
        <i className="fa-solid fa-box"></i> Products
      </NavLink>
      <NavLink
        to="/dashboard/products/create"
        className="item-link"
      >
        <i className="fa-solid fa-plus"></i> New Products
      </NavLink>
    </div>
  );
}
