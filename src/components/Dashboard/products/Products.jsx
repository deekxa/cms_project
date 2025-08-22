import React, { useState, useEffect, useContext } from "react";
import AuthContext from "../../../context/Authcontext";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

const ProductCard = ({ product, onDelete, onEdit }) => (
  <div className="w-full bg-gray-900 border border-gray-700 rounded-xl shadow-md p-4 hover:shadow-lg transition-all flex flex-col">
    
    <div className="w-full h-32 rounded-lg overflow-hidden mb-3 bg-gray-800 flex items-center justify-center">
      <img
        src={`http://127.0.0.1:5000/uploads/${product.image}`}
        alt={product.name}
        className="w-full h-full object-contain"
      />
    </div>

   
    <h3 className="text-base font-semibold mb-1 text-gray-100">{product.name}</h3>
    <p className="text-gray-400 text-sm mb-1">
      Category: {product.category?.name}
    </p>
    <p className="text-pink-400 font-semibold text-sm mb-3">
      ${product.price}
    </p>

    <div className="flex gap-2 mt-auto">
      <button
        onClick={() => onEdit(product.id)}
        className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white text-sm py-1.5 rounded-lg transition"
      >
        Edit
      </button>
      <button
        onClick={() => onDelete(product.id)}
        className="flex-1 bg-red-500 hover:bg-red-600 text-white text-sm py-1.5 rounded-lg transition"
      >
        Delete
      </button>
    </div>
  </div>
);

const Products = () => {
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://127.0.0.1:5000/api/products", {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      const json = await res.json();
      if (json.success && json.data) setProducts(json.data.products);
      else setError("Failed to load products");
    } catch (err) {
      setError("Error fetching products");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [token]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      const res = await fetch(`http://127.0.0.1:5000/api/products/${id}`, {
        method: "DELETE",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });

      if (res.ok) {
        setProducts(products.filter((p) => p.id !== id));
        alert("Product deleted successfully!");
      } else {
        alert("Failed to delete product.");
      }
    } catch (err) {
      console.error(err);
      alert("Error deleting product.");
    }
  };

  const handleEdit = (id) => {
    navigate(`/admin/products/edit/${id}`);
  };

  if (loading) return <div className="p-6 text-center text-gray-300">Loading products...</div>;
  if (error) return <div className="p-6 text-center text-red-400">{error}</div>;

  return (
    <div className="p-6 bg-gray-800 min-h-screen">
     
      <div className="flex justify-between items-center mb-6">
        <div>
          <button
          onClick={() => navigate(-1)} 
          className="absolute top-4 left-4 text-gray-300 hover:text-pink-400 transition"
        >
          <FaArrowLeft size={22} />
        </button>
        </div>
        <h2 className="text-2xl font-bold text-pink-300">Products</h2>
        <button
          onClick={() => navigate("/addproducts")}
          className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-lg text-sm transition"
        >
          + Add Product
        </button>
      </div>

    
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {products.length > 0 ? (
          products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))
        ) : (
          <p className="text-gray-400 col-span-full text-center">
            No products available
          </p>
        )}
      </div>
    </div>
  );
};

export default Products;
