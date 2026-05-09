import { FaCheckCircle } from "react-icons/fa";
import { NavLink } from "react-router-dom";

export default function PasswordChanged() {
  const email = "mbenguef106@gmail.com";

  return (
    <div className="flex min-h-screen">

      {/* IMAGE */}
      <div
        className="w-1/2 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/photo.png')",
        }}
      ></div>

      {/* CONTENT */}
      <div className="w-1/2 bg-white flex items-center justify-center px-10">
        <div className="text-center max-w-md">

          {/* ICON */}
          <FaCheckCircle className="text-green-500 text-6xl mx-auto mb-6" />

          {/* TITLE */}
          <h1 className="text-4xl font-bold mb-4">
            Password Changed
          </h1>

          {/* MESSAGE */}
          <p className="text-gray-600 mb-2">
            We have sent a verification link to your email
          </p>

          <p className="font-semibold mb-6">
            {email}
          </p>

          <p className="text-gray-500 text-sm mb-8">
            Click on the link in your mailbox & all done.
          </p>

          {/* BUTTON PRINCIPAL */}
          <NavLink to="/login">
            <button className="w-full bg-[#D4AF37] text-white py-3 rounded-md hover:bg-black transition">
              Back to Login
            </button>
          </NavLink>

          {/* OPTION RESEND */}
          <button className="w-full mt-3 border border-gray-300 py-3 rounded-md hover:bg-gray-100 transition">
            Resend Link
          </button>

        </div>
      </div>

    </div>
  );
}