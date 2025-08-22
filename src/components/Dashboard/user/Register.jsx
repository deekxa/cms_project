import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import ReCAPTCHA from "react-google-recaptcha";

const RegisterForm = () => {
  const [verified, setVerified] = useState(true);
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      phone: Yup.string()
        .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
        .required("Phone is required"),
      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
    }),
    onSubmit: (values, { resetForm }) => {
      if (!verified) {
        toast.error("Complete recaptcha verification to continue");
        return;
      }
      handleRegister(values);
      resetForm();
    },
  });

  const handleCaptcha = () => setVerified(true);

  const handleRegister = async (formData) => {
    const URL = "http://127.0.0.1:5000/api/auth/register";
    try {
      const response = await fetch(URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("Registration successful! Please log in.");
        navigate("/login");
      } else {
        toast.error(data.message || "Registration failed.");
      }
    } catch (error) {
      toast.error("Error occurred while registering.");
      console.log(error);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-tr from-[#141e30] to-[#243b55] px-4">
      <div className="bg-[#1f2a40] text-white rounded-xl shadow-lg w-full max-w-md p-8">
        <h2 className="text-3xl font-bold text-center mb-8">Create Account</h2>
        <form onSubmit={formik.handleSubmit} className="space-y-6">
          <div>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.name}
              className="w-full px-4 py-3 rounded-lg bg-[#2a3b5f] border border-gray-600 focus:ring-2 focus:ring-blue-400 outline-none"
            />
            {formik.touched.name && formik.errors.name && (
              <p className="text-red-400 text-sm mt-1">{formik.errors.name}</p>
            )}
          </div>

          <div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
              className="w-full px-4 py-3 rounded-lg bg-[#2a3b5f] border border-gray-600 focus:ring-2 focus:ring-blue-400 outline-none"
            />
            {formik.touched.email && formik.errors.email && (
              <p className="text-red-400 text-sm mt-1">{formik.errors.email}</p>
            )}
          </div>

          <div>
            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.phone}
              className="w-full px-4 py-3 rounded-lg bg-[#2a3b5f] border border-gray-600 focus:ring-2 focus:ring-blue-400 outline-none"
            />
            {formik.touched.phone && formik.errors.phone && (
              <p className="text-red-400 text-sm mt-1">{formik.errors.phone}</p>
            )}
          </div>

          <div>
            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password}
              className="w-full px-4 py-3 rounded-lg bg-[#2a3b5f] border border-gray-600 focus:ring-2 focus:ring-blue-400 outline-none"
            />
            {formik.touched.password && formik.errors.password && (
              <p className="text-red-400 text-sm mt-1">
                {formik.errors.password}
              </p>
            )}
          </div>

          <div className="flex justify-center">
            <ReCAPTCHA
              sitekey={"6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"}
              onChange={handleCaptcha}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:opacity-90 transition cursor-pointer py-3 rounded-lg font-semibold mt-2"
          >
            Register
          </button>
        </form>

        <div className="flex justify-center w-full mt-6">
          <Link to="/login">
            <p className="text-sm text-gray-400">
              Already have an account? <span className="text-red-400">Login</span>
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterForm;
