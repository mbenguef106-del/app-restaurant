import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const isValidEmail = email.includes("@");

  const handleContinue = () => {
    if (isValidEmail) {
      //  envoie vers page confirmation email envoyé
      navigate("/verification-sent");
    }
  };

  return (
    <div className="flex min-h-screen">

      {/* IMAGE GAUCHE */}
      <div
        className="w-1/2 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/photo.png')",
        }}
      ></div>

      {/* FORM DROITE */}
      <div className="w-1/2 bg-white flex items-center justify-center px-10">
        <div className="w-full max-w-md">

          {/* TITLE */}
          <h1 className="text-4xl font-bold mb-6">
            Forgot Password
          </h1>

          <p className="text-gray-500 text-sm mb-8">
            Enter your email address to receive a verification link.
          </p>

          {/* EMAIL INPUT */}
          <div className="relative mb-6">

            <span className="absolute left-3 top-3 text-gray-400">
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
            onClick={handleContinue}
            disabled={!isValidEmail}
            className={`w-full py-3 rounded-md text-white transition ${
              isValidEmail
                ? "bg-[#D4AF37] hover:bg-black"
                : "bg-gray-300 cursor-not-allowed"
            }`}
          >
            Continuer
          </button>

        </div>
      </div>

    </div>
  );
}