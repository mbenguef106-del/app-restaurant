import { FaEye, FaEyeSlash, FaFacebookF } from "react-icons/fa"
import { Link, NavLink, useNavigate } from "react-router-dom"
import { useState } from "react"


import { toast } from "sonner"
import { FcGoogle } from "react-icons/fc"
import { Lock } from "lucide-react"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const savedUser = localStorage.getItem("Info-user")
    if (!savedUser) {
      toast.error("Aucun compte trouvé ❌")
      return
    }
    const user = JSON.parse(savedUser)
    if (user.email === email && user.password === password) {
      toast.success("Connexion réussie ✅")
      navigate("/dashboard")
    } else {
      toast.error("Email ou mot de passe incorrect ❌")
    }
    console.log(localStorage.getItem("Info-user"))
  }
  localStorage.getItem("Info-user")
  return (
    <div className="flex min-h-screen">
      {/* PARTIE GAUCHE */}
      <div className="flex w-1/2 flex-col items-center justify-center">
        <h1 className="mb-8 text-4xl font-bold">Welcom back!</h1>

        <form onSubmit={handleSubmit} className="w-full max-w-sm rounded p-6">
          <div className="relative mb-4">
            <span className="absolute top-1/2 left-3 -translate-y-1/2 p-2 font-bold text-yellow-500">
              @
            </span>
            {/* email */}
            <input
              type="email"
              value={email}
              placeholder=" email adress"
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded border p-2 pl-10"
            />
          </div>
          {/* password */}
          <div className="relative mb-4">
            <div className="relative w-full">
              <Lock
                size={18}
                className="absolute top-1/2 left-3 -translate-y-1/2 text-yellow-500"
              />

              <input
                type={showPassword ? "text" : "password"}
                value={password}
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded border p-2 pl-10"
              />
            </div>

            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute top-2 right-3 cursor-pointer text-gray-600"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <button
          type="submit"
          className="w-70 rounded-2xl bg-[#D4AF37] px-4 py-2"
        >
          Login
        </button>
        </form>
        
        {/* TERMS TEXT */}
        <NavLink to="/forgotpassword">
          <p className="mt-4 text-end text-xs leading-relaxed text-[#D4AF37]">
            <span className="font-semibold text-[#D4AF37]">
              forgot password?
            </span>
          </p>
        </NavLink>
       
        

        {/* OR */}
        <div className="my-6 flex items-center gap-4">
          <div className="h-[1px] flex-1 bg-gray-300"></div>
          <span className="text-sm text-gray-500">OR</span>
          <div className="h-[1px] flex-1 bg-gray-300"></div>
        </div>
        <div className="mb-6 flex gap-4">
          <button className="flex w-1/2 items-center justify-center gap-2 rounded-md border p-3">
            <FcGoogle className="text-2xl" />
            Google
          </button>

          <button className="flex w-1/2 items-center justify-center gap-2 rounded-md border p-3">
            <FaFacebookF className="text-blue-600" />
            Facebook
          </button>
        </div>
        <p className="text-center text-sm text-gray-500">
          Don't have an account?{" "}
          <NavLink
            to="/register"
            className="font-semibold text-[#D4AF37] hover:underline"
          >
            Sign up
          </NavLink>
        </p>
      </div>
    </div>
  )
}
