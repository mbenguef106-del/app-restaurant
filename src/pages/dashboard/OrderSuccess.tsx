import { ArrowLeft } from "lucide-react";
import { Navigate } from "react-router-dom";

export default function OrderSuccess() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8f5f0] p-6">

             <button
      onClick={() => Navigate(-1)}
      className="absolute top-24 left-24 bg-yellow-400
       hover:bg-yellow-500 text-white p-3 rounded-2xl shadow-md cursor-pointer transition"
    >
      <ArrowLeft size={20} />
    </button>

      <div className="bg-white p-10 rounded-3xl shadow-sm text-center max-w-md w-full">

          <img src="/success.png" />

        <h1 className="text-3xl font-bold mb-3">
          Order Placed Successfully
        </h1>

        <p className="text-gray-500 mb-8">
          Votre commande a été envoyée avec succès.
          Merci pour votre achat.
        </p>

      </div>

    </div>
  )
}