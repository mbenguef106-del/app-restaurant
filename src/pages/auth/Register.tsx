import { FaCheckCircle } from "react-icons/fa"
import { NavLink, useNavigate } from "react-router-dom"
import { useState } from "react"
import { Lock } from "lucide-react"
import { toast } from "sonner"

export default function Register() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")

  const navigate = useNavigate()

  const isPasswordMatch = password === confirm && confirm.length > 0

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!email || !password || !confirm) {
      toast.error("Remplissez tous les champs ❌")
      return
    }

    if (!email.includes("@")) {
      toast.error("Email invalide ❌")
      return
    }

    if (password !== confirm) {
      toast.error("Les mots de passe ne correspondent pas ❌")
      return
    }

    localStorage.setItem(
      "Info-user",
      JSON.stringify({
        email,
        password,
      })
    )

    toast.success("Compte créé avec succès ✅")
    navigate("/login")
  }

  return (
    <div className="flex min-h-screen">
      {/* FORM */}
      <div className="flex w-1/2 items-center justify-center px-10">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md space-y-4"
        >
          {/* TITLE */}
          <h1 className="mb-8 text-4xl font-bold">Registration</h1>

          {/* EMAIL */}
          <div className="relative mb-4">
            <span className="absolute top-1/2 left-3 -translate-y-1/2 font-bold text-yellow-500">
              @
            </span>

            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md border p-3 pr-10 pl-10"
            />
          </div>

          {/* PASSWORD */}
          <div className="relative">
            <Lock
              size={18}
              className="absolute top-1/2 left-3 -translate-y-1/2 text-yellow-500"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-md border p-3 pr-10 pl-12"
            />
          </div>

          {/* CONFIRM PASSWORD */}
          <div className="relative mt-6">
            <Lock
              size={18}
              className="absolute top-1/2 left-3 -translate-y-1/2 text-yellow-500"
            />

            <input
              type="password"
              placeholder="Confirm Password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="w-full rounded-md border p-3 pr-10 pl-12"
            />

            {isPasswordMatch && (
              <FaCheckCircle className="absolute top-1/2 right-3 -translate-y-1/2 text-green-500" />
            )}
          </div>

          {/* TERMS */}
          <p className="mt-4 text-center text-sm text-gray-500">
            By signing up, you agree to the{" "}
            <span className="font-semibold text-yellow-500">
              Terms of Use
            </span>{" "}
            and{" "}
            <span className="font-semibold text-yellow-500">
              Privacy Notice
            </span>
          </p>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full rounded-md bg-[#D4AF37] py-3 text-white transition hover:bg-black"
          >
            Sign Up
          </button>

          {/* LOGIN LINK */}
          <p className="text-center text-sm text-gray-500">
            Already have an account?{" "}
            <NavLink
              to="/login"
              className="font-semibold text-[#D4AF37] hover:underline"
            >
              Login
            </NavLink>
          </p>
        </form>
      </div>
    </div>
  )
}