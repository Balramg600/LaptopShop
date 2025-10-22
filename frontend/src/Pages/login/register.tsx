import React, { useState } from "react";
import { UserPlus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import http from "../../services/httpService";

type FieldErrors = {
  name?: string;
  email?: string;
  password?: string;
  confirm_password?: string;
  global?: string;
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Register: React.FC = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm_password: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined, global: undefined }));
  };

  const validate = (): boolean => {
    const e: FieldErrors = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!emailRegex.test(form.email)) e.email = "Enter a valid email address.";
    if (!form.password) e.password = "Password is required.";
    else if (form.password.length < 6) e.password = "Password must be at least 6 characters.";
    if (!form.confirm_password) e.confirm_password = "Please confirm your password.";
    else if (form.password !== form.confirm_password) e.confirm_password = "Passwords do not match.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    if (!validate()) return;

    setLoading(true);
    try {
      const response:any = await http.post("/users/register", {
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      },{})
console.log(response)

      if (response?.data?.success) {
        navigate("/login");
      } else {
        setErrors({ global: response?.data?.msg || "Registration failed" });
      }
    } catch (err: any) {
      if (err?.response) {
        const status = err.response.status;
        const respData = err.response.data;
        const message = respData?.msg || respData?.message || respData?.error;

        if (status === 400) {
          setErrors({ global: message || "Bad request. Please check your input." });
        } else if (status === 409) {
          setErrors({ email: message || "Email already registered." });
        } else if (status >= 500) {
          setErrors({ global: message || "Server error. Please try again later." });
        } else {
          setErrors({ global: message || "An unexpected error occurred." });
        }
      } else if (err?.request) {
        setErrors({ global: "No response from server. Check your network." });
      } else {
        setErrors({ global: "An unexpected error occurred. Please try again." });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center pt-8 bg-gray-100 min-h-screen">
      <div className="w-full max-w-md bg-white rounded shadow p-6">
        <div className="flex flex-col items-center mb-6">
          <UserPlus className="w-10 h-10 text-blue-500 mb-2" />
          <h4 className="text-xl font-bold text-center uppercase mb-1">Register</h4>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-4">
            <label htmlFor="name" className="block text-sm mb-1">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter Name"
              className={`w-full border rounded px-3 py-2 ${
                errors.name ? "border-red-500" : ""
              }`}
              value={form.name}
              onChange={handleChange}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
              required
            />
            {errors.name && (
              <p id="name-error" className="text-red-500 text-sm mt-1" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          <div className="mb-4">
            <label htmlFor="email" className="block text-sm mb-1">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter email"
              className={`w-full border rounded px-3 py-2 ${
                errors.email ? "border-red-500" : ""
              }`}
              value={form.email}
              onChange={handleChange}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              required
            />
            {errors.email && (
              <p id="email-error" className="text-red-500 text-sm mt-1" role="alert">
                {errors.email}
              </p>
            )}
          </div>

          <div className="mb-4">
            <label htmlFor="password" className="block text-sm mb-1">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Password"
              className={`w-full border rounded px-3 py-2 ${
                errors.password ? "border-red-500" : ""
              }`}
              value={form.password}
              onChange={handleChange}
              aria-invalid={!!errors.password}
              aria-describedby={errors.password ? "password-error" : undefined}
              required
            />
            {errors.password && (
              <p id="password-error" className="text-red-500 text-sm mt-1" role="alert">
                {errors.password}
              </p>
            )}
          </div>

          <div className="mb-4">
            <label htmlFor="confirm_password" className="block text-sm mb-1">
              Confirm Password
            </label>
            <input
              id="confirm_password"
              name="confirm_password"
              type="password"
              placeholder="Password"
              className={`w-full border rounded px-3 py-2 ${
                errors.confirm_password ? "border-red-500" : ""
              }`}
              value={form.confirm_password}
              onChange={handleChange}
              aria-invalid={!!errors.confirm_password}
              aria-describedby={errors.confirm_password ? "confirm-password-error" : undefined}
              required
            />
            {errors.confirm_password && (
              <p id="confirm-password-error" className="text-red-500 text-sm mt-1" role="alert">
                {errors.confirm_password}
              </p>
            )}
          </div>

          {errors.global && (
            <div className="mb-3" aria-live="polite">
              <p className="text-red-600 text-sm">{errors.global}</p>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white rounded py-2 font-semibold mt-2 transition disabled:opacity-60"
            disabled={loading}
          >
            {loading ? "Creating..." : "Create Account"}
          </button>
        </form>

        <button
          type="button"
          className="mt-6 text-sm text-blue-600 hover:underline"
          onClick={() => navigate("/login")}
        >
          Already have an account? Login
        </button>
      </div>
    </div>
  );
};

export default Register;