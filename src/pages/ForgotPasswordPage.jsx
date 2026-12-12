
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

const API_URL = "http://localhost:5000/users";

const ForgotPasswordPage = () => {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [generatedCode, setGeneratedCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [userId, setUserId] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Step 1: Check email
  const handleEmailSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error("Please enter your email");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.get(
        `${API_URL}?email=${encodeURIComponent(email.trim().toLowerCase())}`
      );

      if (response.data.length === 0) {
        toast.error("Email not found!");
        return;
      }

      setUserId(response.data[0].id);

      // Generate demo verification code
      const newCode = String(
        Math.floor(100000 + Math.random() * 900000)
      );

      setGeneratedCode(newCode);
      setStep(2);

      toast.success(`Demo verification code: ${newCode}`);

    } catch (error) {
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Verify code
  const handleVerifyCode = (e) => {
    e.preventDefault();

    if (code !== generatedCode) {
      toast.error("Invalid verification code!");
      return;
    }

    toast.success("Email verified successfully!");
    setStep(3);
  };

  // Step 3: Reset password
  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (password.length < 6) {
      toast.error("Password must contain at least 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    setLoading(true);

    try {
      await axios.patch(`${API_URL}/${userId}`, {
        password: password
      });

      toast.success("Password reset successfully!");

      navigate("/login");

    } catch (error) {
      toast.error("Password reset failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-10">

      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">

        <div className="text-center mb-8">

          <div className="text-4xl mb-3">🔑</div>

          <h1 className="text-3xl font-bold text-gray-800">
            Forgot Password
          </h1>

          <p className="text-gray-500 mt-2">
            Reset your account password
          </p>

        </div>

        {/* Step Indicator */}
        <div className="flex justify-center gap-3 mb-8">

          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className={`w-9 h-9 rounded-full flex items-center justify-center font-semibold ${
                step >= item
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-200 text-gray-500"
              }`}
            >
              {item}
            </div>
          ))}

        </div>

        {/* Step 1 */}
        {step === 1 && (

          <form onSubmit={handleEmailSubmit} className="space-y-5">

            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Registered Email
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your registered email"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-indigo-300"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold disabled:opacity-50"
            >
              {loading ? "Checking..." : "Send Verification Code"}
            </button>

          </form>
        )}

        {/* Step 2 */}
        {step === 2 && (

          <form onSubmit={handleVerifyCode} className="space-y-5">

            <p className="text-gray-600 text-sm">
              A demo verification code has been generated for {email}.
              Check the success notification.
            </p>

            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Verification Code
              </label>

              <input
                type="text"
                maxLength={6}
                value={code}
                onChange={(e) =>
                  setCode(e.target.value.replace(/\D/g, ""))
                }
                placeholder="Enter 6-digit code"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-indigo-300"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold"
            >
              Verify Code
            </button>

          </form>
        )}

        {/* Step 3 */}
        {step === 3 && (

          <form onSubmit={handleResetPassword} className="space-y-5">

            <div>
              <label className="block mb-2 font-medium text-gray-700">
                New Password
              </label>

              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter new password"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-indigo-300"
                required
              />
            </div>

            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Confirm Password
              </label>

              <input
                type={showPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-indigo-300"
                required
              />
            </div>

            <label className="flex items-center gap-2 text-sm text-gray-600">
              <input
                type="checkbox"
                checked={showPassword}
                onChange={(e) => setShowPassword(e.target.checked)}
                className="accent-indigo-600"
              />
              Show passwords
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold disabled:opacity-50"
            >
              {loading ? "Updating..." : "Reset Password"}
            </button>

          </form>
        )}

        <p className="text-center mt-6 text-gray-600 text-sm">
          Remember your password?{" "}
          <Link
            to="/login"
            className="text-indigo-600 font-semibold hover:underline"
          >
            Back to Login
          </Link>
        </p>

      </div>
    </div>
  );
};

export default ForgotPasswordPage;
