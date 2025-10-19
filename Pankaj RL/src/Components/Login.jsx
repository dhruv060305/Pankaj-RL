import React, { useState } from "react";

const Login = () => {
  const [role, setRole] = useState("admin");

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-600 p-6">
      <div className="w-full max-w-4xl bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl flex flex-col md:flex-row overflow-hidden border border-white/20">
        
        {/* Left Section */}
        <div className="md:w-1/2 flex flex-col items-center justify-center text-white p-10 space-y-6">
          <img
            src="https://cdn-icons-png.flaticon.com/512/201/201623.png"
            alt="Travel Logo"
            className="w-16 h-16"
          />
          <h1 className="text-4xl font-bold">Travel Agency Portal</h1>
          <p className="text-center text-white/80 leading-relaxed">
            Manage your <span className="text-yellow-300">drivers</span>,{" "}
            <span className="text-yellow-300">vehicles</span>, and{" "}
            <span className="text-yellow-300">trips</span> in real time.
          </p>
        </div>

        {/* Right Section (Form) */}
        <div className="md:w-1/2 bg-white flex flex-col justify-center p-10">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
            Welcome Back 👋
          </h2>

          {/* Role Toggle */}
          <div className="flex justify-center space-x-3 mb-6">
            {["admin", "driver"].map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`px-5 py-2 rounded-full font-medium transition-all ${
                  role === r
                    ? "bg-indigo-600 text-white shadow-md"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {r.charAt(0).toUpperCase() + r.slice(1)}
              </button>
            ))}
          </div>

          <form className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="admin@travel.com"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            {/* Actions */}
            <div className="flex justify-between text-sm">
              <a href="#" className="text-indigo-600 hover:underline">
                Forgot password?
              </a>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-2 rounded-lg shadow-md hover:shadow-lg hover:scale-[1.02] transition-transform duration-300"
            >
              Login as {role.charAt(0).toUpperCase() + role.slice(1)}
            </button>
          </form>

          <p className="text-center text-gray-500 text-sm mt-6">
            Don’t have an account?{" "}
            <a href="#" className="text-indigo-600 hover:underline font-medium">
              Contact Admin
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
