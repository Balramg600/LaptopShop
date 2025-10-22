import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import { Lock } from "lucide-react";
import loginImg from "../../assets/login img.jpg";
import http from "../../services/httpService";
import { saveUser } from "../../services/authService";

type FieldErrors = {
  email?: string;
  password?: string;
  global?: string;
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validate = (): boolean => {
    const e: FieldErrors = {};
    if (!email.trim()) e.email = "Email is required.";
    else if (!emailRegex.test(email)) e.email = "Enter a valid email address.";

    if (!password) e.password = "Password is required.";
    else if (password.length < 6) e.password = "Password must be at least 6 characters.";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({}); 

    if (!validate()) return;

    setLoading(true);
    try {
      const response:any = await http.post(
        "/users/login",
        { email, password },
        {
        }
      );


      if (response?.data?.success) {
        saveUser(response.data.data);
        navigate("/dashboard");
      } else {
        setErrors({ global: response?.data?.msg || "Login failed" });
      }
    } catch (err: any) {
      if (err?.response) {
        const status = err.response.status;
        const respData = err.response.data;

        const message = respData?.msg || respData?.message || respData?.error;

        if (status === 400) {
          setErrors({ global: message || "Bad request" });
        } else if (status === 401) {
          setErrors({ global: message || "Invalid credentials" });
        } else if (status >= 500) {
          setErrors({ global: message || "Server error. Please try again later." });
        } else {
          setErrors({ global: message || "An unexpected error occurred." });
        }
      } else if (err?.request) {
        setErrors({ global: "No response from server. Please check your network." });
      } else {
        setErrors({ global: "An unexpected error occurred. Please try again." });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-[100vh] shadow-lg bg-white">
      <div className="hidden sm:block sm:w-2/5 md:w-7/12 bg-gradient-to-br from-blue-600 to-indigo-500 relative">
        <img className="absolute inset-0 w-full h-full object-cover" src={loginImg} alt="bg" />
      </div>

      <div className="w-full sm:w-3/5 md:w-5/12 p-8 flex flex-col items-center">
        <div className="mb-4 flex items-center justify-center w-16 h-16 rounded-full bg-blue-100">
          <Lock className="w-8 h-8 text-blue-500" />
        </div>

        <h1 className="text-2xl font-semibold mb-6">Login</h1>

        <form className="w-full" onSubmit={handleSubmit} noValidate>
          <label className="block mb-2 text-sm font-medium text-gray-700" htmlFor="email">
            Email Address<span className="text-red-500 ml-1">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="text"
            autoComplete="email"
            className={`mb-1 block w-full rounded border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
              errors.email ? "border-red-500" : ""
            }`}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            required
          />
          {errors.email && (
            <p id="email-error" className="text-red-500 text-sm mb-2" role="alert">
              {errors.email}
            </p>
          )}

          <label className="block mb-2 text-sm font-medium text-gray-700 mt-2" htmlFor="password">
            Password<span className="text-red-500 ml-1">*</span>
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            className={`mb-1 block w-full rounded border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
              errors.password ? "border-red-500" : ""
            }`}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? "password-error" : undefined}
            required
          />
          {errors.password && (
            <p id="password-error" className="text-red-500 text-sm mb-2" role="alert">
              {errors.password}
            </p>
          )}

          {/* Global/server errors */}
          {errors.global && (
            <div className="w-full mb-3" aria-live="polite">
              <p className="text-red-600 text-sm">{errors.global}</p>
            </div>
          )}

          <div className="flex items-center mb-4">
            <input id="remember" type="checkbox" className="mr-2 rounded border-gray-300" />
            <label htmlFor="remember" className="text-sm text-gray-700">
              Remember me
            </label>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded font-semibold transition disabled:opacity-60"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <button
          type="button"
          className="mt-6 text-sm text-blue-600 hover:underline"
          onClick={() => navigate("/register")}
        >
          Don't have an account? Sign Up
        </button>
      </div>
    </div>
  );
};

export default Login;