import React, { useState, useEffect, useContext } from "react";
import AuthContext from "../../../context/Authcontext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FaArrowLeft } from "react-icons/fa";


const CategoryCard = ({ category, onEdit, onDelete }) => (
  <div className="w-full bg-gray-800 rounded-xl shadow-md p-5 hover:shadow-lg transition flex flex-col">
    <h3 className="text-lg font-semibold mb-2 text-white">
      {category.name}
    </h3>
    <p className="text-gray-300 text-sm mb-4">{category.description}</p>

    <div className="flex gap-2 mt-auto">
      <button
        onClick={() => onEdit(category.id)}
        className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white text-sm py-2 rounded-lg transition"
      >
        Edit
      </button>
      <button
        onClick={() => onDelete(category.id)}
        className="flex-1 bg-red-500 hover:bg-red-600 text-white text-sm py-2 rounded-lg transition"
      >
        Delete
      </button>
    </div>
  </div>
);

const Categories = () => {
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  
  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://127.0.0.1:5000/api/categories", {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      const json = await res.json();
      if (json.success && json.data) setCategories(json.data);
      else setError("Failed to load categories");
    } catch (err) {
      console.error(err);
      setError("Error fetching categories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, [token]);


  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this category?")) return;

    try {
      const res = await fetch(`http://127.0.0.1:5000/api/categories/${id}`, {
        method: "DELETE",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      const result = await res.json();

      if (res.ok && result.success) {
        toast.success("Category deleted successfully!");
        setCategories(categories.filter((c) => c.id !== id));
      } else {
        toast.error(result.message || "Failed to delete category");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error deleting category");
    }
  };


  const handleEdit = (id) => navigate(`/categories/edit/${id}`);

  
  const handleAdd = () => navigate("/addcategories");

  if (loading) return <div className="p-8 text-center text-gray-300">Loading categories...</div>;
  if (error) return <div className="p-8 text-center text-red-400">{error}</div>;

  return (
    <div className="min-h-screen w-full bg-gray-700 p-8">
      <div className="max-w-7xl mx-auto">

        <div className="flex justify-between items-center mb-8">
          <button
          onClick={() => navigate(-1)} 
          className="absolute top-4 left-4 text-gray-300 hover:text-pink-400 transition"
        >
          <FaArrowLeft size={22} />
        </button>
          <h2 className="text-3xl font-bold text-white">Categories Dashboard</h2>
          <button
            onClick={handleAdd}
            className="bg-pink-500 hover:bg-pink-600 text-white px-5 py-2 rounded-lg text-sm shadow transition"
          >
            + Add Category
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.length > 0 ? (
            categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))
          ) : (
            <p className="text-gray-300 col-span-full text-center">
              No categories available
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Categories;
