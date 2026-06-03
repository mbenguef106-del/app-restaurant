import React from 'react'
import { Navigate } from 'react-router-dom'

export default function Opening() {

     const [active, setActive] = useState("personal")
  const navigate = useNavigate()

  return (
    <div>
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
              onClick={() => Navigate("/dashboard/login-security")}
              className="flex w-full items-center justify-between rounded-2xl bg-[#faf7ef] px-4 py-4 hover:bg-[#f3ecd8]"
            >
              <span className="font-medium">
                Login & Password
              </span>
              <ChevronRight size={18} />
            </button>

            {/* LOGOUT */}
            <button
              onClick={() => Navigate("/login")}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-red-50 px-4 py-4 font-semibold text-red-500 hover:bg-red-100"
            >
              <LogOut size={18} />
              Logout
            </button>

          </div>

        </div>
      
    </div>
  )
}
