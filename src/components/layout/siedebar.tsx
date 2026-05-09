import { NavLink } from "react-router-dom"

export default function Sidebar() {
  return (
    <div className="w-64 bg-white p-6 shadow-lg h-screen">
      
      <h1 className="mb-8 text-2xl font-bold">
        SAFUL<span className="text-[#D4AF37]"> Parfums</span>
      </h1>

      <nav className="flex flex-col gap-4 text-gray-700 font-medium">
        
        <NavLink
          to="/dashboard/parfums"
          className="hover:text-[#D4AF37]"
        >
          Parfums
        </NavLink>

        <NavLink
          to="/dashboard/nouveautes"
          className="hover:text-[#D4AF37]"
        >
          Nouveautés
        </NavLink>

        <NavLink
          to="/dashboard/commandes"
          className="hover:text-[#D4AF37]"
        >
          Commandes
        </NavLink>

        <NavLink
          to="/dashboard/clients"
          className="hover:text-[#D4AF37]"
        >
          Clients
        </NavLink>

        <NavLink
          to="/dashboard/settings"
          className="hover:text-[#D4AF37]"
        >
          Paramètres
        </NavLink>

      </nav>
    </div>
  )
}