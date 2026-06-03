import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const isValidEmail = email.includes("@");

 const handleContinue = () => {
  if (isValidEmail) {
    navigate("/reset");
  }
};

  return (
    <div className="flex min-h-screen">

      {/* FORM DROITE */}
      <div className="w-1/2 flex items-center justify-center ">
        <div className="w-full max-w-md">

          {/* TITLE */}
          <h1 className="text-3xl font-bold ">
            Forgot Password
          </h1>

          <p className="text-black text-sm mb-2">
            Enter your email address to receive a verification link.
          </p>

          {/* EMAIL INPUT */}
          <div className="relative mb-6">

            <span className="absolute left-3 top-3 text-[#D4AF37]">
              @
            </span>

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 p-3 pl-10 rounded-md outline-none focus:border-black"
            />
          </div>

          {/* BUTTON */}
          <button
          
            disabled={!isValidEmail}
            className={`w-full py-3 rounded-md text-white transition ${
              isValidEmail
                ? "bg-[#D4AF37] hover:bg-black"
                : "bg-[#D4AF37] cursor-not-allowed"
            }`}
              onClick={() => navigate("/reset-password")}
          >
            Continuer
          </button>

        </div>
      </div>

    </div>
  );
}