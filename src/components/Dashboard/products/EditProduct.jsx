import React, { useContext, useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import AuthContext from "../../../context/Authcontext";
import { useNavigate, useParams } from "react-router-dom";

const EditProduct = () => {
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();
  const { id } = useParams();

  const [productData, setProductData] = useState(null);
  const [categories, setCategories] = useState([]);
  const [preview, setPreview] = useState(null);

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(`http://127.0.0.1:5000/api/categories`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (!res.ok || !data.success) throw new Error("Failed to fetch categories");
        setCategories(data.data || []);
      } catch (error) {
        toast.error(error.message || "Error loading categories");
      }
    };
    fetchCategories();
  }, [token]);

  // Fetch product by ID
  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        const res = await fetch(`http://127.0.0.1:5000/api/products/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        const product = data.data || data.product;

        if (product) {
          setProductData({
            name: product.name || "",
            description: product.description || "",
            price: product.price || "",
            categoryId: String(product.categoryId || ""),
            image: null,
          });
          if (product.image) setPreview(`http://127.0.0.1:5000/uploads/${product.image}`);
        } else {
          toast.error("Failed to load product data.");
        }
      } catch (error) {
        console.error(error);
        toast.error("Something went wrong while fetching product.");
      }
    };

    fetchProduct();
  }, [id, token]);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: productData || {
      name: "",
      description: "",
      price: "",
      categoryId: "",
      image: null,
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Product name is required"),
      description: Yup.string().required("Description is required"),
      price: Yup.number().typeError("Must be a number").required("Price is required"),
      categoryId: Yup.string().required("Category is required"),
    }),
    onSubmit: async (values) => {
      try {
        const formData = new FormData();
        formData.append("name", values.name);
        formData.append("description", values.description);
        formData.append("price", values.price);
        formData.append("categoryId", values.categoryId);
        if (values.image) formData.append("image", values.image);

        const res = await fetch(`http://127.0.0.1:5000/api/products/${id}`, {
          method: "PATCH",
          headers: { Authorization: `Bearer ${token}` },
          body: formData,
        });

        const result = await res.json();
        if (res.ok && result.success) {
          toast.success("Product updated successfully!");
          navigate("/products");
        } else {
          toast.error(result.message || "Failed to update product.");
        }
      } catch (error) {
        console.error(error);
        toast.error("Something went wrong while updating the product.");
      }
    },
  });

  return (
    <div className="min-h-screen flex justify-center items-start py-16 px-4 bg-gradient-to-tr from-gray-100 to-gray-200">
      <div className="w-full max-w-xl p-8 rounded-3xl backdrop-blur-md bg-white/30 border border-white/20 shadow-lg">
        <h1 className="text-3xl font-bold mb-8 text-center text-pink-400">Edit Product</h1>

        <form onSubmit={formik.handleSubmit} className="grid grid-cols-1 gap-6">
          {/* Product Name */}
          <div className="p-4 rounded-2xl bg-white/50 border border-white/20 shadow-sm">
            <label className="block text-sm font-semibold text-gray-700 mb-1">Product Name *</label>
            <input
              type="text"
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Enter product name"
              className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-pink-300 outline-none bg-white/30 text-gray-800"
            />
            {formik.touched.name && formik.errors.name && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.name}</p>
            )}
          </div>

          {/* Price */}
          <div className="p-4 rounded-2xl bg-white/50 border border-white/20 shadow-sm">
            <label className="block text-sm font-semibold text-gray-700 mb-1">Price *</label>
            <input
              type="text"
              name="price"
              value={formik.values.price}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Enter price"
              className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-pink-300 outline-none bg-white/30 text-gray-800"
            />
            {formik.touched.price && formik.errors.price && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.price}</p>
            )}
          </div>

          {/* Description */}
          <div className="p-4 rounded-2xl bg-white/50 border border-white/20 shadow-sm">
            <label className="block text-sm font-semibold text-gray-700 mb-1">Description *</label>
            <textarea
              name="description"
              value={formik.values.description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Write product description..."
              rows={3}
              className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-pink-300 outline-none bg-white/30 text-gray-800"
            />
            {formik.touched.description && formik.errors.description && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.description}</p>
            )}
          </div>

          {/* Category */}
          <div className="p-4 rounded-2xl bg-white/50 border border-white/20 shadow-sm">
            <label className="block text-sm font-semibold text-gray-700 mb-1">Category *</label>
            <select
              name="categoryId"
              value={formik.values.categoryId}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-pink-300 outline-none bg-white/30 text-gray-800"
            >
              <option value="">Select category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
            {formik.touched.categoryId && formik.errors.categoryId && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.categoryId}</p>
            )}
          </div>

          {/* Product Image */}
          <div className="p-4 rounded-2xl bg-white/50 border border-white/20 shadow-sm">
            <label className="block text-sm font-semibold text-gray-700 mb-1">Product Image</label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={(event) => {
                const file = event.currentTarget.files[0];
                formik.setFieldValue("image", file);
                setPreview(file ? URL.createObjectURL(file) : null);
              }}
              className="w-full px-4 py-2 rounded-xl border border-gray-300 bg-white/30 text-gray-800"
            />
            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="mt-3 w-32 h-32 object-contain rounded-lg border"
              />
            )}
          </div>

          {/* Submit */}
          <div className="flex justify-center mt-4">
            <button
              type="submit"
              className="px-8 py-2 bg-pink-400 hover:bg-pink-500 text-white rounded-2xl shadow-md font-semibold transition transform hover:scale-105"
            >
              Update Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProduct;
