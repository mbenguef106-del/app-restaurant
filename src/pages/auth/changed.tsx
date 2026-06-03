
import { NavLink } from "react-router-dom"

export default function PasswordChanged() {
const user = JSON.parse(
  localStorage.getItem("Info-user") || "{}"
)

  return (
    <div className="flex min-h-screen">
      {/* CONTENT */}
      <div className="flex w-1/2 items-center justify-center  px-10">
        <div className="max-w-md text-center">
          

          {/* TITLE */}
          <h1 className="mb-4 text-4xl font-bold">Password Changed</h1>

          {/* MESSAGE */}
          <p className="mb-2 text-gray-600">
            We have sent a verification link to your email
          </p>
         

          <p className="mb-6 font-semibold">{user.email}</p>

          <p className="mb-8 text-sm text-gray-500">
            Click on the link in your mailbox & all done.
          </p>

          {/* BUTTON PRINCIPAL */}
          <NavLink to="/login">
            <button className="w-full rounded-md bg-[#D4AF37] py-3 text-white transition hover:bg-black">
              Back to Login
            </button>
          </NavLink>

          {/* OPTION RESEND */}
          <NavLink to="/verification-sent">
          <button className="mt-3 w-full rounded-md border border-gray-300 py-3 transition hover:bg-gray-100">
            Resend Link
          </button>
          </NavLink>
        </div>
      </div>
    </div>
  )
}
