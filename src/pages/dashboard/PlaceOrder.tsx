import { useState } from "react"
import { Trash2, Printer } from "lucide-react"

export default function PlaceOrder() {
 const [cart, setCart] = useState<CartItem[]>([
    {
      id: 1,
      name: "Luxury Gold",
      price: 25000,
      qty: 2,
      image:
        "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800",
    },
    {
      id: 2,
      name: "Rose Elixir",
      price: 18000,
      qty: 1,
      image:
        "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800",
    },
  ])

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id))
  }

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  )

  const tax = 2000
  const shipping = 3000
  const total = subtotal + tax + shipping

  return (
    <div className="min-h-screen w-full bg-[#f8f5f0] p-4 md:p-8">

      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold">
          Commande
        </h1>

        <p className="mt-1 text-gray-500">
          Order ID :
          <span className="ml-2 font-bold text-[#D4AF37]">
            E65785
          </span>
        </p>
      </div>

      {/* CLIENT INFO */}
      <div className="bg-white rounded-2xl p-6 shadow-sm mb-8">

        <h2 className="text-xl font-bold mb-6">
          Informations du client
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* NOM */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold">
              Nom complet
            </label>

            <input
              type="text"
              placeholder="Entrer votre nom"
              className="border rounded-xl p-3 outline-none"
            />
          </div>

          {/* GENRE */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold">
              Genre
            </label>

            <select className="border rounded-xl p-3 outline-none">
              <option>Choisir</option>
              <option>Homme</option>
              <option>Femme</option>
            </select>
          </div>

          {/* VILLE */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold">
              Ville
            </label>

            <input
              type="text"
              placeholder="Ville"
              className="border rounded-xl p-3 outline-none"
            />
          </div>

          {/* TELEPHONE */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold">
              Téléphone
            </label>

            <input
              type="text"
              placeholder="Numéro téléphone"
              className="border rounded-xl p-3 outline-none"
            />
          </div>

          {/* EMAIL */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold">
              Adresse email
            </label>

            <input
              type="email"
              placeholder="Email"
              className="border rounded-xl p-3 outline-none"
            />
          </div>

          {/* CLIENT ID */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold">
              Identifiant Client
            </label>

            <input
              type="text"
              placeholder="Client ID"
              className="border rounded-xl p-3 outline-none"
            />
          </div>

        </div>

        {/* ADRESSE */}
        <div className="mt-4 flex flex-col gap-2">

          <label className="text-sm font-semibold">
            Adresse
          </label>

          <textarea
            rows="4"
            placeholder="Adresse du destinataire..."
            className="w-full border rounded-xl p-3 outline-none resize-none"
          />

        </div>
      </div>

      {/* REVIEW + SUMMARY */}
      <div className="flex flex-col xl:flex-row gap-6">

        {/* TABLE */}
        <div className="flex-1 bg-white rounded-2xl p-6 shadow-sm overflow-x-auto">

          <h2 className="text-xl font-bold mb-6">
            Revoir les commandes
          </h2>

          {/* HEADER */}
          <div className="min-w-[600px] grid grid-cols-5 border-b pb-3 text-sm font-semibold text-gray-500">
            <span>Image</span>
            <span>Nom</span>
            <span>Prix</span>
            <span>Qté</span>
            <span>Action</span>
          </div>

          {/* ROWS */}
          <div className="min-w-[600px] flex flex-col">

            {cart.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-5 items-center py-4 border-b gap-4"
              >

                {/* IMAGE */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 rounded-xl object-cover"
                />

                {/* NAME */}
                <span className="font-semibold truncate">
                  {item.name}
                </span>

                {/* PRICE */}
                <span className="font-bold text-[#D4AF37]">
                  {item.price} FCFA
                </span>

                {/* QTY */}
                <span>{item.qty}</span>

                {/* DELETE */}
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 size={18} />
                </button>

              </div>
            ))}

          </div>

        </div>

        {/* SUMMARY */}
        <div className="w-full xl:w-[350px] bg-white rounded-2xl p-6 shadow-sm h-fit">

          <h2 className="text-xl font-bold mb-6">
            Résumé Paiement
          </h2>

          <div className="space-y-4">

            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{subtotal} FCFA</span>
            </div>

            <div className="flex justify-between">
              <span>Tax</span>
              <span>{tax} FCFA</span>
            </div>

            <div className="flex justify-between">
              <span>Charges</span>
              <span>{shipping} FCFA</span>
            </div>

            <hr />

            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>

              <span className="text-[#D4AF37]">
                {total} FCFA
              </span>
            </div>

          </div>

          {/* BUTTONS */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3">

            <button className="flex-1 border border-[#D4AF37] text-[#D4AF37] py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-[#f7f1df]">
              <Printer size={18} />
              Print
            </button>

            <button className="flex-1 bg-[#D4AF37] text-white py-3 rounded-xl font-semibold hover:bg-[#c49b2e]">
              Place Order
            </button>

          </div>

        </div>

      </div>
    </div>
  )
}