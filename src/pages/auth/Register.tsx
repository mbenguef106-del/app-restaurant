import { FcGoogle } from "react-icons/fc";
import { FaFacebookF, FaCheckCircle } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { useState } from "react";

export default function Register() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const isEmailValid = email.includes("@");
  const isPasswordMatch = password === confirm && confirm.length > 0;

  return (
    <div className="flex min-h-screen">

      {/* IMAGE */}
      <div
        className="w-1/2 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/photo.png')",
        }}
      ></div>

      {/* FORM */}
      <div className="w-1/2 bg-white flex items-center justify-center px-10">
        <div className="w-full max-w-md">

          {/* TITLE */}
          <h1 className="text-4xl font-bold mb-8">
            Create Account
          </h1>

          {/* EMAIL + CHECK */}
          <div className="relative mb-4">
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border p-3 rounded-md pr-10"
            />
            {isEmailValid && (
              <FaCheckCircle className="absolute right-3 top-3 text-green-500" />
            )}
          </div>

          {/* PASSWORD */}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border p-3 mb-4 rounded-md"
          />

          {/* CONFIRM PASSWORD */}
          <div className="relative mb-6">
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="w-full border p-3 rounded-md pr-10"
            />
            {isPasswordMatch && (
              <FaCheckCircle className="absolute right-3 top-3 text-green-500" />
            )}
          </div>

          {/* BUTTON */}
          <button className="w-full bg-[#D4AF37] text-white py-3 rounded-md hover:bg-black transition">
            Sign Up
          </button>

          {/* TERMS TEXT */}
          <p className="text-xs text-gray-500 mt-4 text-center leading-relaxed">
            By signing up below, you agree to the{" "}
            <span className="text-[#D4AF37] font-semibold">Terms of Use</span> and{" "}
            <span className="text-[#D4AF37] font-semibold">Privacy Notice</span>.
          </p>

          {/* OR */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-[1px] bg-gray-300"></div>
            <span className="text-sm text-gray-500">OR</span>
            <div className="flex-1 h-[1px] bg-gray-300"></div>
          </div>

          {/* SOCIAL */}
          <div className="flex gap-4 mb-6">

            <button className="w-1/2 border p-3 rounded-md flex items-center justify-center gap-2">
              <FcGoogle className="text-2xl" />
              Google
            </button>

            <button className="w-1/2 border p-3 rounded-md flex items-center justify-center gap-2">
              <FaFacebookF className="text-blue-600" />
              Facebook
            </button>

          </div>

          {/* LOGIN LINK */}
          <p className="text-center text-sm text-gray-500">
            Already have an account?{" "}
            <NavLink to="/login" className="text-[#D4AF37] font-semibold hover:underline">
              Login
            </NavLink>
          </p>

        </div>
      </div>

    </div>
  );
}