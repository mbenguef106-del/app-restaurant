import { useState } from "react"
import { Trash2, Printer, X } from "lucide-react"
import { useNavigate } from "react-router-dom"

type CartItem = {
  id: number
  name: string
  price: number
  qty: number
  image: string
}

export default function PlaceOrder() {
  const navigate = useNavigate()

  const [showInvoice, setShowInvoice] = useState(false)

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

  const removeItem = (id: number) => {
    setCart(cart.filter((item) => item.id !== id))
  }

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0)

  const tax = 2000
  const shipping = 3000
  const total = subtotal + tax + shipping

  return (
    <div className="relative min-h-screen w-full bg-[#f8f5f0] p-4 md:p-8">
      {/* INVOICE MODAL */}
      {showInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          {/* PAPER */}
          <div className="relative w-full max-w-2xl rounded-3xl bg-white p-8 shadow-2xl">
            {/* CLOSE */}
            <button
              onClick={() => setShowInvoice(false)}
              className="absolute top-5 right-5 rounded-full bg-gray-100 p-2 hover:bg-gray-200"
            >
              <X size={18} />
            </button>

            {/* TOP */}
            <div className="mb-8 flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-bold text-[#D4AF37]">Invoice</h1>

                <p className="mt-2 text-gray-500">Receipt : REC1236</p>
              </div>

              <div className="text-right text-sm text-gray-500">
                <p>Date : {new Date().toLocaleDateString()}</p>
                <p>Client ID : CLT4521</p>
              </div>
            </div>

            {/* TABLE */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b text-left text-gray-500">
                    <th className="pb-3">Produit</th>
                    <th className="pb-3">Qté</th>
                    <th className="pb-3">Prix</th>
                    <th className="pb-3">Total</th>
                  </tr>
                </thead>

                <tbody>
                  {cart.map((item) => (
                    <tr key={item.id} className="border-b">
                      <td className="py-4 font-semibold">{item.name}</td>

                      <td>{item.qty}</td>

                      <td>{item.price} FCFA</td>

                      <td className="font-bold text-[#D4AF37]">
                        {item.price * item.qty} FCFA
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* TOTAL */}
            <div className="mt-8 ml-auto w-full max-w-sm space-y-3">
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

              <div className="flex justify-between text-xl font-bold">
                <span>Total</span>

                <span className="text-[#D4AF37]">{total} FCFA</span>
              </div>
            </div>

            {/* PRINT BUTTON */}
            <button
              onClick={() => navigate("/dashboard/invoice")}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#D4AF37] py-3 text-[#D4AF37] hover:bg-[#f7f1df]"
            >
              <Printer size={18} />
              Invoice
            </button>
          </div>
        </div>
      )}

      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold md:text-3xl">Commande</h1>

        <p className="mt-1 text-gray-500">
          Order ID :
          <span className="ml-2 font-bold text-[#D4AF37]">E65785</span>
        </p>
      </div>

      {/* CLIENT INFO */}
      {/* CLIENT INFO */}
      <div className="mb-8 rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="mb-6 text-xl font-bold">Informations du client</h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* NOM */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold">Nom complet</label>

            <input
              type="text"
              placeholder="Entrer votre nom"
              className="rounded-xl border p-3 outline-none"
            />
          </div>

          {/* GENRE */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold">Genre</label>

            <select className="rounded-xl border p-3 outline-none">
              <option>Choisir</option>
              <option>Homme</option>
              <option>Femme</option>
            </select>
          </div>

          {/* VILLE */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold">Ville</label>

            <input
              type="text"
              placeholder="Ville"
              className="rounded-xl border p-3 outline-none"
            />
          </div>

          {/* TELEPHONE */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold">Téléphone</label>

            <input
              type="text"
              placeholder="Téléphone"
              className="rounded-xl border p-3 outline-none"
            />
          </div>

          {/* CLIENT ID */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold">Client ID</label>

            <input
              type="text"
              placeholder="CLT4521"
              className="rounded-xl border p-3 outline-none"
            />
          </div>

          {/* EMAIL */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold">Adresse Email</label>

            <input
              type="email"
              placeholder="email@gmail.com"
              className="rounded-xl border p-3 outline-none"
            />
          </div>
        </div>

        {/* ADDRESS */}
        <div className="mt-4 flex flex-col gap-2">
          <label className="text-sm font-semibold">Adresse</label>

          <textarea
            rows={4}
            placeholder="Entrer votre adresse..."
            className="w-full resize-none rounded-xl border p-3 outline-none"
          />
        </div>
      </div>

      {/* REVIEW + SUMMARY */}
      <div className="flex flex-col gap-6 xl:flex-row">
        {/* TABLE */}
        <div className="flex-1 overflow-x-auto rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-xl font-bold">Revoir les commandes</h2>

          <div className="grid min-w-[600px] grid-cols-5 border-b pb-3 text-sm font-semibold text-gray-500">
            <span>Image</span>
            <span>Nom</span>
            <span>Prix</span>
            <span>Qté</span>
            <span>Action</span>
          </div>

          <div className="flex min-w-[600px] flex-col">
            {cart.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-5 items-center gap-4 border-b py-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-14 w-14 rounded-xl object-cover"
                />

                <span className="truncate font-semibold">{item.name}</span>

                <span className="font-bold text-[#D4AF37]">
                  {item.price} FCFA
                </span>

                <span>{item.qty}</span>

                <button
                  onClick={() => removeItem(item.id)}
                  className="cursor-pointer text-red-500 hover:text-red-700"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* SUMMARY */}
        <div className="h-fit w-full rounded-2xl bg-white p-6 shadow-sm xl:w-[350px]">
          <h2 className="mb-6 text-xl font-bold">Résumé Paiement</h2>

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

              <span className="text-[#D4AF37]">{total} FCFA</span>
            </div>
          </div>

          {/* BUTTONS */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => setShowInvoice(true)}
              className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#D4AF37] py-3 text-[#D4AF37] hover:bg-[#f7f1df]"
            >
              <Printer size={18} />
              Print
            </button>

            <button
              onClick={() => navigate("/dashboard/order-success")}
              className="flex-1 cursor-pointer rounded-xl bg-[#D4AF37] py-3 font-semibold text-white hover:bg-[#c49b2e]"
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
