// React files
import { Route, Routes } from "react-router-dom";

// Dashboard files
import Dashboard from "./Pages/Dashboard/Dashboard";

// Users files
import Users from "./Pages/Dashboard/Users/Users";
import UpdateUsers from "./Pages/Dashboard/Users/UpdateUsers";
import CreateUser from "./Pages/Dashboard/Users/CreateUser";

// Website files
import SignUp from "./Pages/Website/Auth/SignUp";
import Login from "./Pages/Website/Auth/Login";
import Home from "./Pages/Website/Home";
import RequireAuth from "./Pages/Website/Auth/RequireAuth";
import PresistLogin from "./Pages/Website/Auth/PresistLogin";
//, Products Files
import Products from "./Pages/Dashboard/Products/Products";
import UpdateProducts from "./Pages/Dashboard/Products/UpdateProducts";
import NewProducts from "./Pages/Dashboard/Products/NewProducts";
// ! CODE
export default function App() {
  return (
    <div>
      <Routes>
        <Route path="/register" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="" element={<Home />} />
        {/* Protected Routes */}
        <Route element={<PresistLogin />}>
          <Route element={<RequireAuth />}>
            <Route path="/dashboard" element={<Dashboard />}>
              <Route path="users" element={<Users />} />
              <Route path="users/:id" element={<UpdateUsers />} />
              <Route path="user/create" element={<CreateUser />} />
              <Route path="products" element={<Products />} />
              <Route path="products/:id" element={<UpdateProducts/>} />
              <Route path="products/create" element={<NewProducts/>} />
            </Route>
          </Route>
        </Route>
      </Routes>
    </div>
  );
}
