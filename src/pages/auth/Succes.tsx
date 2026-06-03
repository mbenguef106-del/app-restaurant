import { FaCheckCircle } from "react-icons/fa"
import { NavLink } from "react-router-dom"

export default function VerificationSent() {
  const user = JSON.parse(
  localStorage.getItem("Info-user") || "{}"
)

  return (
    <div className="flex min-h-screen">
      
      <div className="flex w-1/2 items-center justify-center bg-white px-10">
        <div className="max-w-md text-center">
          {/* ICON */}
          <FaCheckCircle className="mx-auto mb-6 text-6xl text-green-500" />

          {/* TITLE */}
          <h1 className="mb-4 text-4xl font-bold">Verification Sent</h1>

          {/* MESSAGE */}
          <p className="mb-2 text-gray-600">
            We have sent a verification link to your email
          </p>

          {/* EMAIL */}
         <p className="mb-6 font-semibold">{user.email}</p>

          {/* INSTRUCTION */}
          <p className="mb-10 text-sm leading-relaxed text-gray-500">
            Click on the link in your mail box & all done.
          </p>

          {/* BUTTON BACK LOGIN */}
          <NavLink to="/login">
            <button className="w-full rounded-md bg-[#D4AF37] py-3 text-white transition hover:bg-black">
              Back to Login
            </button>
          </NavLink>

          {/* MESSAGE SUCCESS EN BAS */}
          <p className="mt-6 text-sm font-medium text-green-500">
            Verification Link Sent Successfully
          </p>
        </div>
      </div>
    </div>
  )
}
