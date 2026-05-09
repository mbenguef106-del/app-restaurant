import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ResetPassword() {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const isMatch =
    newPassword.length > 0 &&
    newPassword === confirmPassword;

  const handleReset = () => {
    if (isMatch) {
      // après succès → page confirmation
      navigate("/password-changed");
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
          <h1 className="text-4xl font-bold mb-8">
            Reset Password
          </h1>

          {/* NEW PASSWORD */}
          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full border border-gray-300 p-3 mb-4 rounded-md outline-none focus:border-black"
          />

          {/* CONFIRM PASSWORD */}
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full border border-gray-300 p-3 mb-4 rounded-md outline-none focus:border-black"
          />

          {/* ERROR MESSAGE */}
          {confirmPassword.length > 0 && !isMatch && (
            <p className="text-red-500 text-sm mb-4">
              Passwords do not match
            </p>
          )}

          {/* BUTTON */}
          <button
            onClick={handleReset}
            disabled={!isMatch}
            className={`w-full py-3 rounded-md text-white transition ${
              isMatch
                ? "bg-[#D4AF37] hover:bg-black"
                : "bg-gray-300 cursor-not-allowed"
            }`}
          >
            Reset Password
          </button>

        </div>
      </div>

    </div>
  );
}