import React, { useContext, useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import AuthContext from "../../../context/Authcontext";
import { useNavigate, useParams } from "react-router-dom";

const EditCategory = () => {
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();
  const { id } = useParams(); 

  const [categoryData, setCategoryData] = useState(null);

  
  useEffect(() => {
    if (!id) return;

    const fetchCategory = async () => {
      try {
        const res = await fetch(`http://127.0.0.1:5000/api/categories/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();

        if (data.success && data.data) {
          setCategoryData({
            name: data.data.name || "",
            description: data.data.description || "",
          });
        } else {
          toast.error("Failed to load category data.");
        }
      } catch (error) {
        console.error(error);
        toast.error("Something went wrong while fetching category.");
      }
    };

    fetchCategory();
  }, [id, token]);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: categoryData || {
      name: "",
      description: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Category name is required"),
      description: Yup.string().required("Description is required"),
    }),
    onSubmit: async (values) => {
      try {
        const patchData = {
          name: values.name,
          description: values.description,
        };

        const res = await fetch(`http://127.0.0.1:5000/api/categories/${id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(patchData),
        });

        const result = await res.json();

        if (res.ok && result.success) {
          toast.success("Category updated successfully!");
          navigate("/categories");
        } else {
          toast.error(result.message || "Failed to update category.");
        }
      } catch (error) {
        console.error(error);
        toast.error("Something went wrong while updating the category.");
      }
    },
  });

  return (
    <div className="min-h-screen flex justify-center items-start py-16 px-4 bg-gradient-to-tr from-gray-100 to-gray-200">
      <div className="w-full max-w-xl p-8 rounded-3xl backdrop-blur-md bg-white/30 border border-white/20 shadow-lg">
        <h1 className="text-3xl font-bold mb-8 text-center text-pink-400">
          Edit Category
        </h1>

        <form onSubmit={formik.handleSubmit} className="grid grid-cols-1 gap-6">
          
          <div className="p-4 rounded-2xl bg-white/50 border border-white/20 shadow-sm">
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Category Name *
            </label>
            <input
              type="text"
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Enter category name"
              className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-pink-300 outline-none bg-white/30 text-gray-800"
            />
            {formik.touched.name && formik.errors.name && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.name}</p>
            )}
          </div>

      
          <div className="p-4 rounded-2xl bg-white/50 border border-white/20 shadow-sm">
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Description *
            </label>
            <textarea
              name="description"
              value={formik.values.description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Write category description..."
              rows={3}
              className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-pink-300 outline-none bg-white/30 text-gray-800"
            />
            {formik.touched.description && formik.errors.description && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.description}</p>
            )}
          </div>

        
          <div className="flex justify-center mt-4">
            <button
              type="submit"
              className="px-8 py-2 bg-pink-400 hover:bg-pink-500 text-white rounded-2xl shadow-md font-semibold transition transform hover:scale-105"
            >
              Update Category
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditCategory;
