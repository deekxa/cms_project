import React, { useContext } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import AuthContext from "../../../context/Authcontext";
import { useNavigate } from "react-router-dom";
import { FaTimes } from "react-icons/fa";

const AddNewCategory = () => {
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: { name: "", description: "" },
    validationSchema: Yup.object({
      name: Yup.string().required("Category name is required"),
      description: Yup.string().required("Description is required"),
    }),
    onSubmit: async (values) => {
      try {
        const res = await fetch(`http://127.0.0.1:5000/api/categories`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(values),
        });

        const result = await res.json();

        if (res.ok) {
          toast.success("Category added successfully!");
          
          // ✅ reset form instead of navigating away
          formik.resetForm();

          // ✅ stay on same page, or if you want to refresh categories list, 
          // navigate("/addcategory") works too
          navigate("/addcategories"); 
        } else {
          toast.error(result.message || "Failed to add category.");
        }
      } catch {
        toast.error("Something went wrong while adding the category.");
      }
    },
  });

  return (
    <div className="min-h-screen flex justify-center items-start py-16 px-4 bg-gray-800">
      <div className="w-full max-w-xl p-8 rounded-3xl bg-gray-700/90 border border-gray-600 shadow-xl backdrop-blur-sm relative">
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 right-4 text-gray-300 hover:text-pink-400 transition"
        >
          <FaTimes size={22} />
        </button>

        <h1 className="text-3xl font-bold text-center mb-8 text-pink-400">
          Add New Category
        </h1>

        <form onSubmit={formik.handleSubmit} className="grid grid-cols-1 gap-6">
          {/* Category Name */}
          <div className="p-4 rounded-2xl bg-gray-800 border border-gray-600 shadow-inner">
            <label className="block text-sm font-semibold text-gray-100 mb-1">
              Category Name *
            </label>
            <input
              type="text"
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Enter category name"
              className="w-full px-4 py-2 rounded-xl border border-gray-500 bg-gray-700 text-white placeholder-gray-400 focus:ring-2 focus:ring-pink-400 outline-none"
            />
            {formik.touched.name && formik.errors.name && (
              <p className="text-red-400 text-xs mt-1">{formik.errors.name}</p>
            )}
          </div>

          {/* Description */}
          <div className="p-4 rounded-2xl bg-gray-800 border border-gray-600 shadow-inner">
            <label className="block text-sm font-semibold text-gray-100 mb-1">
              Description *
            </label>
            <textarea
              name="description"
              value={formik.values.description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Write category description..."
              rows={4}
              className="w-full px-4 py-2 rounded-xl border border-gray-500 bg-gray-700 text-white placeholder-gray-400 focus:ring-2 focus:ring-pink-400 outline-none"
            />
            {formik.touched.description && formik.errors.description && (
              <p className="text-red-400 text-xs mt-1">{formik.errors.description}</p>
            )}
          </div>

          <div className="flex justify-center mt-4">
            <button
              type="submit"
              className="px-8 py-2 bg-pink-400 hover:bg-pink-500 text-white rounded-2xl shadow-md font-semibold transition transform hover:scale-105"
            >
              Add Category
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddNewCategory;
