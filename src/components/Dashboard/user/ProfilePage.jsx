import React, { useContext } from "react";
import AuthContext from "../../../context/Authcontext";
import { FaUserAlt, FaEnvelope, FaPhone, FaIdBadge, FaUserShield, FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const ProfilePage = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-800 px-4">
        <p className="text-gray-300">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-800 px-4 relative">
      <button
        onClick={() => navigate(-1)}
        className="absolute top-4 left-4 text-gray-300 hover:text-pink-400 transition"
      >
        <FaArrowLeft size={22} />
      </button>

      <div className="w-full max-w-lg bg-gray-900 rounded-3xl shadow-xl p-8 border border-gray-700">
        <div className="text-center mb-8">
          <div className="w-28 h-28 mx-auto rounded-full bg-pink-500 flex items-center justify-center text-white text-5xl font-bold shadow-md">
            {user.name?.charAt(0).toUpperCase() || "U"}
          </div>
          <h2 className="mt-4 text-2xl font-bold text-pink-300">{user.name || "Unknown User"}</h2>
          <p className="text-gray-400 capitalize">{user.role || "N/A"}</p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3 bg-gray-800 p-4 rounded-xl shadow hover:bg-gray-700 transition">
            <FaIdBadge className="text-pink-400 text-lg" />
            <div>
              <p className="text-gray-400 text-sm">User ID</p>
              <p className="text-gray-200 font-medium">{user.id || "N/A"}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-gray-800 p-4 rounded-xl shadow hover:bg-gray-700 transition">
            <FaEnvelope className="text-pink-400 text-lg" />
            <div>
              <p className="text-gray-400 text-sm">Email</p>
              <p className="text-gray-200 font-medium">{user.email || "N/A"}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-gray-800 p-4 rounded-xl shadow hover:bg-gray-700 transition">
            <FaPhone className="text-pink-400 text-lg" />
            <div>
              <p className="text-gray-400 text-sm">Phone</p>
              <p className="text-gray-200 font-medium">{user.phone || "N/A"}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-gray-800 p-4 rounded-xl shadow hover:bg-gray-700 transition">
            <FaUserShield className="text-pink-400 text-lg" />
            <div>
              <p className="text-gray-400 text-sm">Role</p>
              <p className="text-gray-200 font-medium capitalize">{user.role || "N/A"}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
