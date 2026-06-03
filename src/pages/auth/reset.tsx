import { Lock } from "lucide-react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function ResetPassword() {
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const navigate = useNavigate()

  const isMatch = newPassword.length > 0 && newPassword === confirmPassword

  const handleReset = () => {
    if (isMatch) {
      // après succès → page confirmation
      navigate("/password-changed")
    }
  }

  return (
    <div className="flex min-h-screen">
      {/* FORM DROITE */}
      <div className="flex w-1/2 items-center justify-center px-10">
        <div className="w-full max-w-md">
          {/* TITLE */}
          <h1 className="mb-8 text-4xl font-bold">Reset Password</h1>

          {/* NEW PASSWORD */}

          <form
            onSubmit={(e) => {
              e.preventDefault()
              handleReset()
            }}
            className="w-full max-w-md"
          >
            {/* NEW PASSWORD */}
            <div className="relative mb-4">
              <Lock
                size={18}
                className="absolute top-1/2 left-3 -translate-y-1/2 text-yellow-500"
              />

              <input
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full rounded-md border border-gray-300 p-3 pl-10 outline-none focus:border-black"
              />
            </div>

            {/* CONFIRM PASSWORD */}
            <div className="relative mb-4">
              <Lock
                size={18}
                className="absolute top-1/2 left-3 -translate-y-1/2 text-yellow-500"
              />

              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-md border border-gray-300 p-3 pl-10 outline-none focus:border-black"
              />
            </div>

            {/* ERROR MESSAGE */}
            {confirmPassword.length > 0 && !isMatch && (
              <p className="mb-4 text-sm text-red-500">
                Passwords do not match
              </p>
            )}

            {/* BUTTON */}
            <button
              type="submit"
              disabled={!isMatch}
              className={`w-full rounded-md py-3 text-white transition ${
                isMatch
                  ? "bg-[#D4AF37] hover:bg-black"
                  : "cursor-not-allowed bg-gray-300"
              }`}
            >
              change Password
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
