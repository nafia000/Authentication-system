
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../contexts/AuthContext";

import {
  validateFullName,
  validateUsername,
  validateEmail,
  validatePassword
} from "../utils/validation";

const RegisterPage = () => {

  const navigate = useNavigate();
  const { register, checkUsername } = useAuth();

  // Form state
  const [form, setForm] = useState({
    fullName: "",
    username: "",
    email: "",
    password: ""
  });

  // Error state
  const [errors, setErrors] = useState({});

  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [usernameExists, setUsernameExists] = useState(false);

  // Handle input changes
  const handleChange = (e) => {

    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));

  };

  // Validate when leaving an input
  const handleBlur = (e) => {

    const { name } = e.target;

    setTouched((prev) => ({
      ...prev,
      [name]: true
    }));

  };

  // Real-time validation using useEffect
  useEffect(() => {

    const newErrors = {
      fullName: validateFullName(form.fullName),
      username: validateUsername(form.username),
      email: validateEmail(form.email),
      password: validatePassword(form.password)
    };

    setErrors(newErrors);

  }, [form]);

  // Check duplicate username using useEffect
  useEffect(() => {

    if (validateUsername(form.username)) {
      setUsernameExists(false);
      return;
    }

    let cancelled = false;

    const timer = setTimeout(async () => {

      try {

        const exists = await checkUsername(form.username);

        if (!cancelled) {
          setUsernameExists(exists);
        }

      } catch (error) {

        if (!cancelled) {
          setUsernameExists(false);
        }

      }

    }, 400);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };

  }, [form.username, checkUsername]);

  // Input border styling
  const inputClass = (field) => {

    const shouldShowError = touched[field] || submitted;

    if (
      shouldShowError &&
      (errors[field] || (field === "username" && usernameExists))
    ) {
      return "border-red-500 focus:ring-red-200";
    }

    return "border-gray-300 focus:ring-indigo-200";
  };

  // Display error messages only
  const showMessage = (field) => {

    if (!touched[field] && !submitted) return null;

    if (field === "username" && usernameExists && !errors.username) {
      return (
        <p className="text-red-500 text-sm mt-1">
          Username already exists
        </p>
      );
    }

    if (errors[field]) {
      return (
        <p className="text-red-500 text-sm mt-1">
          {errors[field]}
        </p>
      );
    }

    return null;
  };

  // Handle registration
  const handleSubmit = async (e) => {

    e.preventDefault();

    setSubmitted(true);

    const newErrors = {
      fullName: validateFullName(form.fullName),
      username: validateUsername(form.username),
      email: validateEmail(form.email),
      password: validatePassword(form.password)
    };

    setErrors(newErrors);

    setTouched({
      fullName: true,
      username: true,
      email: true,
      password: true
    });

    const hasErrors = Object.values(newErrors).some(
      (error) => error !== ""
    );

    if (hasErrors) {
      toast.error("Please correct all form errors");
      return;
    }

    setLoading(true);

    try {

      // Check duplicate username
      const exists = await checkUsername(form.username);

      if (exists) {
        setUsernameExists(true);
        toast.error("Username already exists!");
        return;
      }

      // Register user
      await register({
        ...form,
        avatar: "",
        createdAt: new Date().toISOString()
      });

      toast.success("Registration successful!");

      navigate("/login");

    } catch (error) {

      toast.error(
        error.response?.data?.message || "Registration failed!"
      );

    } finally {
      setLoading(false);
    }
  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-10">

      <div className="bg-white w-full max-w-xl p-8 md:p-10 rounded-2xl shadow-xl">

        {/* Heading */}
        <div className="text-center mb-8">

          <div className="text-5xl mb-3">
            🔐
          </div>

          <h1 className="text-3xl font-bold text-gray-800">
            Create Account
          </h1>

          <p className="text-gray-500 mt-2">
            Register to get started
          </p>

        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Full Name */}
          <div>

            <label className="block mb-2 font-medium text-gray-700">
              Full Name
            </label>

            <input
              type="text"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter your full name"
              className={`w-full px-4 py-3 border rounded-xl outline-none focus:ring-2 ${inputClass("fullName")}`}
            />

            {showMessage("fullName")}

          </div>

          {/* Username */}
          <div>

            <label className="block mb-2 font-medium text-gray-700">
              Username
            </label>

            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter username"
              className={`w-full px-4 py-3 border rounded-xl outline-none focus:ring-2 ${inputClass("username")}`}
            />

            {showMessage("username")}

          </div>

          {/* Email */}
          <div>

            <label className="block mb-2 font-medium text-gray-700">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter your email"
              className={`w-full px-4 py-3 border rounded-xl outline-none focus:ring-2 ${inputClass("email")}`}
            />

            {showMessage("email")}

          </div>

          {/* Password */}
          <div>

            <label className="block mb-2 font-medium text-gray-700">
              Password
            </label>

            <div className="relative">

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Enter your password"
                className={`w-full px-4 py-3 pr-20 border rounded-xl outline-none focus:ring-2 ${inputClass("password")}`}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-indigo-600"
              >
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>

            {showMessage("password")}

          </div>

          {/* Register Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold transition disabled:opacity-50"
          >
            {loading ? "Creating Account..." : "Register"}
          </button>

        </form>

        {/* Login Link */}
        <p className="text-center mt-7 text-gray-600">

          Already have an account?{" "}

          <Link
            to="/login"
            className="text-indigo-600 font-semibold hover:underline"
          >
            Login
          </Link>

        </p>

      </div>

    </div>
  );
};

export default RegisterPage;
