import { useState } from "react"
import { ChevronRight, LogOut } from "lucide-react"
import { useNavigate } from "react-router-dom"

export default function Settings() {
  const [active, setActive] = useState("personal")
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-[#f8f5f0] p-4 md:p-8">

      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6">

        {/* LEFT SIDEBAR */}
        <div className="rounded-3xl bg-white p-6 shadow-sm">

          {/* PROFILE */}
          <div className="flex flex-col items-center border-b pb-6">

            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop"
              alt=""
              className="h-28 w-28 rounded-full object-cover"
            />

            <h2 className="mt-4 text-xl font-bold">
              Fatimah Ndiaye
            </h2>

            <p className="text-sm text-gray-500">
              Manager
            </p>

          </div>

          {/* MENU */}
          <div className="mt-6 space-y-3">

            {/* PERSONAL */}
            <button
              onClick={() => {
                setActive("personal")
                navigate("/dashboard/settings/personal")
              }}
              className={`flex w-full items-center justify-between rounded-2xl px-4 py-4 transition ${
                active === "personal"
                  ? "bg-[#D4AF37] text-white"
                  : "bg-[#faf7ef]"
              }`}
            >
              <span className="font-medium">
                Personal Information
              </span>
              <ChevronRight size={18} />
            </button>

            {/* EMPLOYERS */}
            <button
              onClick={() => navigate("/dashboard/employers")}
              className="flex w-full items-center justify-between rounded-2xl bg-[#faf7ef] px-4 py-4 hover:bg-[#f3ecd8]"
            >
              <span className="font-medium">
                Employers Management
              </span>
              <ChevronRight size={18} />
            </button>

            {/* OPENING HOURS */}
            <button
              onClick={() => navigate("/dashboard/opening-hours")}
              className="flex w-full items-center justify-between rounded-2xl bg-[#faf7ef] px-4 py-4 hover:bg-[#f3ecd8]"
            >
              <span className="font-medium">
                Opening Hours
              </span>
              <ChevronRight size={18} />
            </button>

            {/* LOGIN */}
            <button
              onClick={() => navigate("/dashboard/login-security")}
              className="flex w-full items-center justify-between rounded-2xl bg-[#faf7ef] px-4 py-4 hover:bg-[#f3ecd8]"
            >
              <span className="font-medium">
                Login & Password
              </span>
              <ChevronRight size={18} />
            </button>

            {/* LOGOUT */}
            <button
              onClick={() => navigate("/login")}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-red-50 px-4 py-4 font-semibold text-red-500 hover:bg-red-100"
            >
              <LogOut size={18} />
              Logout
            </button>

          </div>

        </div>

        {/* RIGHT CONTENT */}
        <div className="rounded-3xl bg-white p-6 shadow-sm md:p-8">

          {/* TITLE */}
          <div className="border-b pb-5">

            <h1 className="text-3xl font-bold">
              Personal Information
            </h1>

            <p className="mt-2 text-gray-500">
              Gérez vos informations personnelles et votre profil manager.
            </p>

          </div>

          {/* TEXT */}
          <div className="mt-6 rounded-2xl bg-[#faf7ef] p-5">

            <p className="leading-7 text-gray-600">
              Fatimah Ndiaye est manager principal de SAFUL Parfums.
              Elle supervise les ventes, les employés et la gestion
              quotidienne de la boutique.
            </p>

          </div>

          {/* FORM */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">

            <input className="rounded-xl border p-3" defaultValue="Fatimah" />
            <input className="rounded-xl border p-3" defaultValue="Ndiaye" />
            <input className="rounded-xl border p-3" defaultValue="+221 77 000 00 00" />
            <input className="rounded-xl border p-3" defaultValue="fatimah@gmail.com" />
            <input className="rounded-xl border p-3" defaultValue="Dakar" />
            <input className="rounded-xl border p-3" defaultValue="Manager" />

          </div>

          {/* ADDRESS */}
          <textarea
            rows={4}
            className="mt-6 w-full rounded-xl border p-3"
            defaultValue="Sacré-Cœur 3, Dakar, Sénégal"
          />

          {/* SAVE */}
          <div className="mt-10 flex justify-center">

            <button className="rounded-xl bg-[#D4AF37] px-10 py-3 font-semibold text-white hover:bg-[#c89f2d]">
              Save Changes
            </button>

          </div>

        </div>

      </div>

    </div>
  )
}