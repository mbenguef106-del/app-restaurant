import { useState } from "react"
import { Plus, Pencil, Trash2 } from "lucide-react"
import { useNavigate } from "react-router-dom"

export default function Clients() {
  const navigate = useNavigate()
 const [showPopup, setShowPopup] = useState(false)
  const [clients] = useState([
    {
      id: 1,
      name: "Fatimah Ndiaye",
      image:
        "https://randomuser.me/api/portraits/women/44.jpg",
      orders: 12,
      expense: "120 000 FCFA",
      gender: "Femme",
      address: "Dakar, Sénégal",
    },
    {
      id: 2,
      name: "Moussa Fall",
      image:
        "https://randomuser.me/api/portraits/men/32.jpg",
      orders: 8,
      expense: "85 000 FCFA",
      gender: "Homme",
      address: "Thiès, Sénégal",
    },
    {
      id: 3,
      name: "Awa Diop",
      image:
        "https://randomuser.me/api/portraits/women/68.jpg",
      orders: 15,
      expense: "200 000 FCFA",
      gender: "Femme",
      address: "Saint-Louis",
    },
    {
      id: 4,
      name: "Ibrahima Sow",
      image:
        "https://randomuser.me/api/portraits/men/45.jpg",
      orders: 5,
      expense: "45 000 FCFA",
      gender: "Homme",
      address: "Kaolack",
    },
    {
      id: 5,
      name: "Mariama Ba",
      image:
        "https://randomuser.me/api/portraits/women/22.jpg",
      orders: 20,
      expense: "300 000 FCFA",
      gender: "Femme",
      address: "Dakar",
    },
    {
      id: 6,
      name: "Cheikh Gueye",
      image:
        "https://randomuser.me/api/portraits/men/50.jpg",
      orders: 10,
      expense: "95 000 FCFA",
      gender: "Homme",
      address: "Mbour",
    },
    {
      id: 7,
      name: "Sokhna Diallo",
      image:
        "https://randomuser.me/api/portraits/women/33.jpg",
      orders: 7,
      expense: "70 000 FCFA",
      gender: "Femme",
      address: "Ziguinchor",
    },
    {
      id: 8,
      name: "Omar Kane",
      image:
        "https://randomuser.me/api/portraits/men/61.jpg",
      orders: 14,
      expense: "170 000 FCFA",
      gender: "Homme",
      address: "Touba",
    },
  ])

  return (
    <div className="min-h-screen bg-[#f8f5f0] p-4 md:p-8">

      {/* HEADER */}
      <div className="mb-6 flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between">

        <div>
          <h1 className="text-2xl font-bold">
            Clients
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Gestion des clients
          </p>
        </div>

        {/* ADD BUTTON */}
        <button
          onClick={() => navigate("/dashboard/add-client")}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3 font-semibold text-white hover:bg-[#c89f2d]"
        >

          <Plus size={18} />

          Add Client

        </button>

      </div>

      {/* TABLE */}
      <div className="overflow-x-auto rounded-2xl bg-white p-4 shadow-sm">

        {/* TABLE HEADER */}
        <div className="grid min-w-[900px] grid-cols-6 gap-4 border-b pb-4 text-sm font-semibold text-gray-500">

          <span>Nom</span>
          <span>Ordres</span>
          <span>Dépense</span>
          <span>Genre</span>
          <span>Adresse</span>
          <span>Action</span>

        </div>

        {/* TABLE BODY */}
        <div>

          {clients.map((client) => (
            <div
              key={client.id}
              className="grid min-w-[900px] grid-cols-6 items-center gap-4 border-b py-4 hover:bg-[#faf7ef]"
            >

              {/* CLIENT */}
              <div className="flex items-center gap-3">

                <img
                  src={client.image}
                  alt=""
                  className="h-12 w-12 rounded-full object-cover"
                />

                <p className="font-semibold">
                  {client.name}
                </p>

              </div>

              {/* ORDERS */}
              <p className="font-medium">
                {client.orders}
              </p>

              {/* EXPENSE */}
              <p className="font-semibold text-[#D4AF37]">
                {client.expense}
              </p>

              {/* GENDER */}
              <p>
                {client.gender}
              </p>

              {/* ADDRESS */}
              <p className="text-sm text-gray-500">
                {client.address}
              </p>

              {/* ACTIONS */}
              <div className="flex items-center gap-3">

                <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-500 hover:bg-blue-100">

                  <Pencil size={18} />

                </button>

                <button
  onClick={() => setShowPopup(true)}
  className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-500 hover:bg-red-100"
>
  <Trash2 size={18} />
</button>

              </div>

            </div>
          ))}

        </div>

      </div>
      {/* DELETE POPUP */}
{showPopup && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

    <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-lg">

      {/* ICON */}
      <div className="flex justify-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
          <Trash2 className="text-red-500" size={30} />
        </div>
      </div>

      {/* TITLE */}
      <h2 className="mt-5 text-center text-xl font-bold">
        Delete Client ?
      </h2>

      {/* MESSAGE */}
      <p className="mt-2 text-center text-gray-500">
        Êtes-vous sûr de supprimer ce client ?
      </p>

      {/* BUTTONS */}
      <div className="mt-6 flex gap-3">

        <button
          onClick={() => setShowPopup(false)}
          className="flex-1 rounded-xl border py-3 font-semibold"
        >
          Non
        </button>

        <button
          onClick={() => {
            alert("Client supprimé avec succès")
            setShowPopup(false)
          }}
          className="flex-1 rounded-xl bg-red-500 py-3 font-semibold text-white"
        >
          Oui
        </button>

      </div>

    </div>

  </div>
)}

    </div>
  )
}