import React, { useContext, useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import AuthContext from "../../../context/Authcontext";
import { useNavigate } from "react-router-dom";
import { FaTimes } from "react-icons/fa";

const AddNewProduct = () => {
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();
  const [imagePreview, setImagePreview] = useState(null);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(`http://127.0.0.1:5000/api/categories`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Failed to fetch categories");
        const data = await res.json();
        setCategories(data.data);
      } catch (error) {
        toast.error(error.message || "Error loading categories");
      }
    };
    fetchCategories();
  }, [token]);

  const formik = useFormik({
    initialValues: {
      name: "",
      description: "",
      price: "",
      image: null,
      categoryId: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Product name is required"),
      description: Yup.string().required("Description is required"),
      price: Yup.number().typeError("Must be a number").required("Price is required"),
      categoryId: Yup.string().required("Category is required"),
    }),
    onSubmit: async (values) => {
      const formData = new FormData();
      formData.append("name", values.name);
      formData.append("description", values.description);
      formData.append("price", values.price);
      formData.append("image", values.image);
      formData.append("categoryId", values.categoryId);

      try {
        const res = await fetch(`http://127.0.0.1:5000/api/products`, {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
          body: formData,
        });

        const result = await res.json();
        if (res.ok) {
          toast.success("Product added successfully!");

          // ✅ reset form + clear preview
          formik.resetForm();
          setImagePreview(null);

          navigate("/addproducts");
        } else {
          toast.error(result.message || "Failed to add product.");
        }
      } catch {
        toast.error("Something went wrong while adding the product.");
      }
    },
  });

  return (
    <div className="min-h-screen flex justify-center items-start py-16 px-4 bg-gray-700">
      <div className="w-full max-w-xl p-8 rounded-3xl bg-gray-800/80 border border-gray-500 shadow-lg relative">

        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 right-4 text-gray-300 hover:text-pink-400 transition"
        >
          <FaTimes size={22} />
        </button>

        <h1 className="text-3xl font-bold text-center mb-8 text-pink-400">Add New Product</h1>

        <form onSubmit={formik.handleSubmit} className="grid grid-cols-1 gap-6">
         
          {/* Product Name */}
          <div className="p-4 rounded-2xl bg-gray-700/70 border border-gray-500 shadow-sm">
            <label className="block text-sm font-semibold text-gray-200 mb-1">Product Name *</label>
            <input
              type="text"
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Enter product name"
              className="w-full px-4 py-2 rounded-xl border border-gray-400 focus:ring-2 focus:ring-pink-300 outline-none bg-gray-600 text-gray-100"
            />
            {formik.touched.name && formik.errors.name && (
              <p className="text-red-400 text-xs mt-1">{formik.errors.name}</p>
            )}
          </div>

          {/* Price */}
          <div className="p-4 rounded-2xl bg-gray-700/70 border border-gray-500 shadow-sm">
            <label className="block text-sm font-semibold text-gray-200 mb-1">Price *</label>
            <input
              type="text"
              name="price"
              value={formik.values.price}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Enter price"
              className="w-full px-4 py-2 rounded-xl border border-gray-400 focus:ring-2 focus:ring-pink-300 outline-none bg-gray-600 text-gray-100"
            />
            {formik.touched.price && formik.errors.price && (
              <p className="text-red-400 text-xs mt-1">{formik.errors.price}</p>
            )}
          </div>

          {/* Description */}
          <div className="p-4 rounded-2xl bg-gray-700/70 border border-gray-500 shadow-sm">
            <label className="block text-sm font-semibold text-gray-200 mb-1">Description *</label>
            <textarea
              name="description"
              value={formik.values.description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Write product description..."
              rows={3}
              className="w-full px-4 py-2 rounded-xl border border-gray-400 focus:ring-2 focus:ring-pink-300 outline-none bg-gray-600 text-gray-100"
            />
            {formik.touched.description && formik.errors.description && (
              <p className="text-red-400 text-xs mt-1">{formik.errors.description}</p>
            )}
          </div>

          {/* Category */}
          <div className="p-4 rounded-2xl bg-gray-700/70 border border-gray-500 shadow-sm">
            <label className="block text-sm font-semibold text-gray-200 mb-1">Category *</label>
            <select
              name="categoryId"
              value={formik.values.categoryId}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full px-4 py-2 rounded-xl border border-gray-400 focus:ring-2 focus:ring-pink-300 outline-none bg-gray-600 text-gray-100"
            >
              <option value="">Select category</option>
              {categories?.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
            {formik.touched.categoryId && formik.errors.categoryId && (
              <p className="text-red-400 text-xs mt-1">{formik.errors.categoryId}</p>
            )}
          </div>

          {/* Image */}
          <div className="p-4 rounded-2xl bg-gray-700/70 border border-gray-500 shadow-sm flex flex-col items-center">
            <label className="block text-sm font-semibold text-gray-200 mb-2">Product Image</label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={(e) => {
                formik.setFieldValue("image", e.target.files[0]);
                setImagePreview(URL.createObjectURL(e.target.files[0]));
              }}
              className="px-3 py-2 rounded-xl border border-gray-400 focus:ring-2 focus:ring-pink-300 outline-none bg-gray-600 text-gray-100"
            />
            {imagePreview && (
              <img
                src={imagePreview}
                alt="Preview"
                className="mt-3 w-28 h-28 object-cover rounded-xl shadow-md border border-gray-500"
              />
            )}
          </div>

          {/* Submit */}
          <div className="flex justify-center mt-4">
            <button
              type="submit"
              className="px-8 py-2 bg-pink-400 hover:bg-pink-500 text-white rounded-2xl shadow-md font-semibold transition transform hover:scale-105"
            >
              Add Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddNewProduct;
