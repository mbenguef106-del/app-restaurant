import { useState } from "react"

export default function Commandes() {
  const [orders] = useState([
    {
      id: "#CMD001",
      table: "Table 01",
      payment: "Payé",
      details: {
        tableNo: 20,
        guests: 4,
        customer: "Manees",
        paymentMethod: "Cash",
        items: [
          {
            name: "Luxury Gold",
            qty: 2,
            price: 25000,
            image:
              "https://images.unsplash.com/photo-1604908177522-040b6e5f1c5f",
          },
          {
            name: "Rose Elixir",
            qty: 1,
            price: 18000,
            image:
              "https://images.unsplash.com/photo-1594035910387-fea47794261f",
          },
        ],
      },
    },

    {
      id: "#CMD002",
      table: "Table 02",
      payment: "Non payé",
      details: {
        tableNo: 12,
        guests: 2,
        customer: "Awa",
        paymentMethod: "Cash",
        items: [
          {
            name: "Oud Royal",
            qty: 1,
            price: 30000,
            image:
              "https://images.unsplash.com/photo-1615634260167-c8cdede054de",
          },
        ],
      },
    },

    {
      id: "#CMD003",
      table: "Table 03",
      payment: "Payé",
      details: {
        tableNo: 33,
        guests: 6,
        customer: "Ibrahima",
        paymentMethod: "Carte",
        items: [
          {
            name: "Amber Gold",
            qty: 2,
            price: 22000,
            image:
              "https://images.unsplash.com/photo-1615634260167-c8cdede054de",
          },
        ],
      },
    },

    {
      id: "#CMD004",
      table: "Table 04",
      payment: "Non payé",
      details: {
        tableNo: 41,
        guests: 3,
        customer: "Fatou",
        paymentMethod: "Cash",
        items: [
          {
            name: "White Musk",
            qty: 1,
            price: 15000,
            image:
              "https://images.unsplash.com/photo-1594035910387-fea47794261f",
          },
        ],
      },
    },

    {
      id: "#CMD005",
      table: "Table 05",
      payment: "Payé",
      details: {
        tableNo: 55,
        guests: 5,
        customer: "Mamadou",
        paymentMethod: "Cash",
        items: [
          {
            name: "Royal Oud",
            qty: 3,
            price: 28000,
            image:
              "https://images.unsplash.com/photo-1604908177522-040b6e5f1c5f",
          },
        ],
      },
    },
  ])

  const [selected, setSelected] = useState(null)

  return (
    <div className="min-h-screen flex gap-4 bg-[#f8f5f0] p-4 md:p-8">

      {/* LEFT LIST */}
      <div className="w-full lg:w-[45%] bg-white rounded-2xl shadow-sm p-4">

        <h1 className="text-xl font-bold mb-4">
          Commandes En Attente
        </h1>

        <div className="grid grid-cols-2 border-b pb-3 text-sm font-semibold text-gray-500">
          <span>Commande / Table</span>
          <span>Paiement</span>
        </div>

        {orders.map((order) => (
          <div
            key={order.id}
            onClick={() => setSelected(order)}
            className="grid grid-cols-2 items-center border-b py-4 cursor-pointer hover:bg-[#faf7ef]"
          >

            <div>
              <p className="font-semibold">{order.id}</p>
              <p className="text-sm text-gray-500">{order.table}</p>
            </div>

            <span
              className={`px-4 py-2 rounded-full text-xs font-semibold ${
                order.payment === "Payé"
                  ? "bg-green-100 text-green-600"
                  : "bg-red-100 text-red-500"
              }`}
            >
              {order.payment}
            </span>

          </div>
        ))}
      </div>

      {/* RIGHT DETAILS */}
      <div className="flex-1 bg-white rounded-2xl shadow-sm p-6">

        {!selected ? (
          <div className="text-center text-gray-400 mt-20">
            <h1 className="text-xl font-bold">NO ORDER DETAIL</h1>
            <p>Click on a command to view details</p>
          </div>
        ) : (
          <>
            {/* HEADER */}
            <h2 className="text-xl font-bold mb-4">
              {selected.id} - {selected.payment}
            </h2>

            {/* INFO */}
            <div className="bg-gray-50 p-4 rounded-xl mb-6 space-y-2">
              <p><b>Table No:</b> {selected.details.tableNo}</p>
              <p><b>Guests:</b> {selected.details.guests}</p>
              <p><b>Customer:</b> {selected.details.customer}</p>
              <p><b>Payment:</b> {selected.details.paymentMethod}</p>
            </div>

            {/* ITEMS */}
            <h3 className="font-semibold mb-3">Orders</h3>

            <div className="space-y-3">
              {selected.details.items.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between border-b pb-3"
                >

                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      className="w-12 h-12 rounded-xl object-cover"
                    />
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-gray-500">
                        x{item.qty}
                      </p>
                    </div>
                  </div>

                  <p className="font-bold text-[#D4AF37]">
                    {item.price * item.qty} FCFA
                  </p>

                </div>
              ))}
            </div>

          </>
        )}

      </div>

    </div>
  )
}