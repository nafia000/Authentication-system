
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { useAuth } from "../contexts/AuthContext";

const DashboardPage = () => {
  const { user, logout, fetchCurrentUser } = useAuth();
  const navigate = useNavigate();

  // Dark mode
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("auth-dark-mode") === "true"
  );

  // Profile picture
  const [preview, setPreview] = useState(user?.avatar || "");
  const [uploading, setUploading] = useState(false);

  // Update preview when user data changes
  useEffect(() => {
    setPreview(user?.avatar || "");
  }, [user?.avatar]);

  // Save theme
  useEffect(() => {
    localStorage.setItem("auth-dark-mode", darkMode);
  }, [darkMode]);

  // Toggle theme
  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  // Logout
  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully!");
    navigate("/login", { replace: true });
  };

  // Select profile image
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image!");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image size must be less than 2 MB!");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setPreview(reader.result);
      toast.success("Image preview ready!");
    };

    reader.onerror = () => {
      toast.error("Unable to read image!");
    };

    reader.readAsDataURL(file);
  };

  // Save profile image
  const handleUpload = async () => {
    if (!preview || !user?.id) {
      toast.error("Please select an image first!");
      return;
    }

    if (preview === user.avatar) {
      toast.error("No new picture selected!");
      return;
    }

    setUploading(true);

    try {
      await axios.patch(
        `http://localhost:5000/users/${user.id}`,
        {
          avatar: preview,
        }
      );

      await fetchCurrentUser();

      toast.success("Profile picture updated successfully!");

    } catch (error) {
      console.error("Image upload error:", error);
      toast.error("Failed to update profile picture!");
    } finally {
      setUploading(false);
    }
  };

  // Cancel image preview
  const handleCancel = () => {
    setPreview(user?.avatar || "");
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading dashboard...</p>
      </div>
    );
  }

  const defaultAvatar =
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      user.fullName || user.username || "User"
    )}&background=E0E7FF&color=4F46E5&size=200`;

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode
          ? "bg-slate-950 text-white"
          : "bg-slate-100 text-gray-900"
      }`}
    >

      {/* Navbar */}
      <nav
        className={`px-6 md:px-10 py-5 flex flex-wrap justify-between items-center gap-4 shadow-md ${
          darkMode ? "bg-slate-900" : "bg-white"
        }`}
      >
        <h1 className="text-2xl md:text-3xl font-bold text-indigo-600">
          AuthSystem
        </h1>

        <div className="flex gap-3 items-center">

          {/* Dark mode toggle */}
          <button
            onClick={toggleTheme}
            className="px-4 py-3 rounded-xl border border-indigo-500 text-indigo-500 font-semibold hover:bg-indigo-600 hover:text-white transition"
          >
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl font-semibold transition"
          >
            Logout
          </button>

        </div>
      </nav>

      {/* Dashboard */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-10">

        <div
          className={`rounded-3xl shadow-lg p-6 md:p-12 ${
            darkMode ? "bg-slate-900" : "bg-white"
          }`}
        >

          {/* Welcome */}
          <div className="mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              Welcome, {user.fullName}!
            </h2>

            <p className="text-lg text-gray-500">
              Welcome to your personal dashboard.
            </p>
          </div>

          {/* Profile Section */}
          <div className="flex flex-col md:flex-row items-center gap-8 mb-12">

            {/* Profile Image */}
            <div className="flex flex-col items-center gap-4">

              <img
                src={preview || defaultAvatar}
                alt="Profile"
                onError={(e) => {
                  e.currentTarget.src = defaultAvatar;
                }}
                className="w-40 h-40 rounded-full object-cover border-4 border-indigo-500 shadow-lg"
              />

              <label className="cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl font-semibold transition">
                📷 Choose Picture

                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>

              {preview !== (user.avatar || "") && (
                <div className="flex gap-2">

                  <button
                    onClick={handleUpload}
                    disabled={uploading}
                    className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg disabled:opacity-50"
                  >
                    {uploading ? "Saving..." : "Save Picture"}
                  </button>

                  <button
                    onClick={handleCancel}
                    disabled={uploading}
                    className="bg-gray-500 hover:bg-gray-600 text-white px-5 py-2 rounded-lg"
                  >
                    Cancel
                  </button>

                </div>
              )}

              <p className="text-xs text-gray-500">
                JPG, PNG or WEBP • Maximum 2 MB
              </p>

            </div>

            {/* Profile Details */}
            <div className="text-center md:text-left">

              <h3 className="text-3xl font-bold mb-2">
                {user.fullName}
              </h3>

              <p className="text-lg text-gray-500 mb-3">
                @{user.username}
              </p>

              <p className="text-indigo-500 text-lg">
                {user.email}
              </p>

            </div>

          </div>

          <hr className="border-gray-300 dark:border-slate-700 mb-12" />

          {/* Account Information */}
          <section>

            <h3 className="text-2xl font-bold mb-8">
              Account Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Username */}
              <div className={`p-7 rounded-2xl ${
                darkMode ? "bg-slate-800" : "bg-slate-50"
              }`}>
                <p className="text-gray-500 mb-2">
                  Username
                </p>
                <p className="font-bold text-lg break-all">
                  {user.username}
                </p>
              </div>

              {/* Email */}
              <div className={`p-7 rounded-2xl ${
                darkMode ? "bg-slate-800" : "bg-slate-50"
              }`}>
                <p className="text-gray-500 mb-2">
                  Email Address
                </p>
                <p className="font-bold text-lg break-all">
                  {user.email}
                </p>
              </div>

              {/* Full Name */}
              <div className={`p-7 rounded-2xl ${
                darkMode ? "bg-slate-800" : "bg-slate-50"
              }`}>
                <p className="text-gray-500 mb-2">
                  Full Name
                </p>
                <p className="font-bold text-lg">
                  {user.fullName}
                </p>
              </div>

              {/* Created Date */}
              <div className={`p-7 rounded-2xl ${
                darkMode ? "bg-slate-800" : "bg-slate-50"
              }`}>
                <p className="text-gray-500 mb-2">
                  Account Created
                </p>
                <p className="font-bold text-lg">
                  {user.createdAt
                    ? new Date(user.createdAt).toLocaleDateString()
                    : "Not available"}
                </p>
              </div>

            </div>

          </section>

          {/* Account Status */}
          <div className={`mt-10 p-6 rounded-2xl ${
            darkMode ? "bg-slate-800" : "bg-indigo-50"
          }`}>

            <h3 className="font-bold text-xl mb-2">
              Account Status
            </h3>

            <p className="text-green-500 font-semibold">
              ● Active Account
            </p>

            <p className="text-gray-500 text-sm mt-2">
              Welcome to AuthSystem. Your account is successfully logged in.
            </p>

          </div>

        </div>

        {/* Footer */}
        <footer className="text-center py-8 text-gray-500">
          © 2026 AuthSystem. All rights reserved.
        </footer>

      </main>

    </div>
  );
};

export default DashboardPage;
