import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/Authcontext";
import LoginForm from "./components/Dashboard/user/Login";
import Dashboard from "./components/Dashboard/Dashboard";
import Products from "./components/Dashboard/products/Products";
import Addnewproduct from "./components/Dashboard/Add/Addnewproduct";
import AddNewCategory from "./components/Dashboard/Add/AddCategories";
import ProfilePage from "./components/Dashboard/user/ProfilePage";
import { User, Users } from "lucide-react";
import EditProduct from "./components/Dashboard/products/EditProduct";
import Categories from "./components/Dashboard/categories/Categories";
import EditCategory from "./components/Dashboard/categories/EditCategories";
import RegisterForm from "./components/Dashboard/user/Register";

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<LoginForm />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/products" element={<Products />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/addproducts" element={<Addnewproduct />} />
          <Route path="/formikregister" element={<RegisterForm />} />

          <Route path="/admin/products/edit/:id" element={<EditProduct />} />
          <Route path="/addcategories" element={<AddNewCategory />} />
          <Route path="/categories/edit/:id" element={<EditCategory />} />

          <Route path="/dashboard" element={<Dashboard />}></Route>
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
