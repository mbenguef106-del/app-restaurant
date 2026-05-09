// src/pages/Login.tsx
import { FcGoogle } from "react-icons/fc"
import { FaFacebookF } from "react-icons/fa"
import { NavLink } from "react-router-dom"

export default function Login() {
  return (
    <div className="flex min-h-screen">
      <div
        className="w-1/2 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/photo.png')",
        }}
      ></div>

      {/* PARTIE GAUCHE */}
      <div className="flex w-1/2 items-center justify-center bg-white px-10">
        <div className="w-full max-w-md">
          {/* Titre */}
          <h1 className="mb-8 text-4xl font-bold">Welcom back!</h1>

          {/* Email */}
          <input
            type="email"
            placeholder="Email address"
            className="mb-4 w-full rounded-md border border-gray-300 p-3 outline-none focus:border-black"
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            className="mb-3 w-full rounded-md border border-gray-300 p-3 outline-none focus:border-black"
          />

          {/* Forget password */}
          <div className="mb-6 text-right">
           
              <NavLink
                to="/forgot-password"
                className="text-sm text-[#D4AF37] hover:text-black"
              >
                Forgot Password?
              </NavLink>
            
          </div>

          {/* Bouton */}
          <button className="w-full rounded-md bg-[#D4AF37] py-3 text-white transition hover:bg-gray-800">
            Login In
          </button>

          {/* OR */}
          <div className="my-8 flex items-center gap-4">
            <div className="h-[1px] flex-1 bg-gray-300"></div>
            <span className="text-sm text-gray-500">OR</span>
            <div className="h-[1px] flex-1 bg-gray-300"></div>
          </div>

          {/* Réseaux sociaux */}
          <div className="flex gap-4">
            <button className="flex w-1/2 items-center justify-center gap-2 rounded-md border border-gray-300 py-3 hover:bg-gray-50">
              <FcGoogle className="text-2xl" />
              Google
            </button>

            <button className="flex w-1/2 items-center justify-center gap-2 rounded-md border border-gray-300 py-3 hover:bg-gray-50">
              <FaFacebookF className="text-xl text-blue-600" />
              Facebook
            </button>
          </div>
          {/* SIGN UP EN BAS */}
          <p className="m-8 text-center text-sm text-gray-500">
            Don't have an account?{" "}
            <span className="cursor-pointer font-semibold text-[#D4AF37] hover:underline">
              <NavLink
                to="/register"
                className="font-semibold text-[#D4AF37] hover:underline"
              >
                Sign Up
              </NavLink>
            </span>
          </p>
        </div>
      </div>

      {/* PARTIE DROITE IMAGE */}
    </div>
  )
}
