import React from "react";
import { FaRegUser, FaBoxOpen, FaSignOutAlt } from "react-icons/fa";
import { MdCategory } from "react-icons/md";
import { Link, Outlet, useLocation } from "react-router-dom";
import { useContext } from "react";
import AuthContext from "../../context/Authcontext";

const Dashboard = () => {
  const { logout } = useContext(AuthContext);
  const location = useLocation();

  const menuItems = [
    { name: "Profile", icon: <FaRegUser />, path: "/profile" },
    { name: "Products", icon: <FaBoxOpen />, path: "/products" },
    { name: "Categories", icon: <MdCategory />, path: "/categories" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-800">
     
      <aside className="w-64 bg-gray-900 p-6 text-gray-200 flex flex-col">
        <h2 className="text-2xl font-bold mb-8 text-center text-pink-300">
          Admin Dashboard
        </h2>

        <nav className="flex-1 space-y-2">
          {menuItems.map((item, index) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={index}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded transition ${
                  isActive
                    ? "bg-pink-400 text-black"
                    : "hover:bg-pink-300 hover:text-black"
                }`}
              >
                <span>{item.icon}</span>
                <span className="capitalize">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <button
          onClick={logout}
          className="mt-6 flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500 hover:text-white rounded transition"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </aside>

    
      <main className="flex-1 p-6">
   
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-200">Welcome, Admin</h1>
        </div>

 
        <div className="bg-gray-900 p-8 rounded-3xl shadow-lg min-h-[80vh] border border-gray-700 flex flex-col">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
