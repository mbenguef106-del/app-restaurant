import { FaCheckCircle } from "react-icons/fa";
import { NavLink } from "react-router-dom";

export default function VerificationSent() {
  const email = "mbenguef106@gmail.com";

  return (
    <div className="flex min-h-screen">

      {/* IMAGE GAUCHE */}
      <div
        className="w-1/2 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/photo.png')",
        }}
      ></div>

      {/* CONTENT DROITE */}
      <div className="w-1/2 bg-white flex items-center justify-center px-10">
        <div className="text-center max-w-md">

          {/* ICON */}
          <FaCheckCircle className="text-green-500 text-6xl mx-auto mb-6" />

          {/* TITLE */}
          <h1 className="text-4xl font-bold mb-4">
            Verification Sent
          </h1>

          {/* MESSAGE */}
          <p className="text-gray-600 mb-2">
            We have sent a verification link to your email
          </p>

          {/* EMAIL */}
          <p className="font-semibold text-black mb-6">
            {email}
          </p>

          {/* INSTRUCTION */}
          <p className="text-gray-500 text-sm mb-10 leading-relaxed">
            Click on the link in your mail box & all done.
          </p>

          {/* BUTTON BACK LOGIN */}
          <NavLink to="/login">
            <button className="w-full bg-[#D4AF37] text-white py-3 rounded-md hover:bg-black transition">
              Back to Login
            </button>
          </NavLink>

          {/* MESSAGE SUCCESS EN BAS */}
          <p className="text-green-500 text-sm mt-6 font-medium">
            Verification Link Sent Successfully
          </p>

        </div>
      </div>

    </div>
  );
}