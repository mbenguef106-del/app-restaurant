
import { Outlet } from "react-router-dom";
import { Search, Bell } from "lucide-react";
import Sidebar from "./siedebar";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* SIDEBAR FIXE */}
      <Sidebar />

      {/* RIGHT SIDE */}
      <div className="flex-1 flex flex-col">

        {/* HEADER FIXE */}
        <div className="bg-white px-8 py-4 flex items-center justify-between shadow">

          <h1 className="text-2xl font-bold">
            Point<span className="text-[#D4AF37]">Sett</span>
          </h1>

          <div className="flex items-center gap-4">

            <div className="flex items-center border rounded-lg px-4 py-2 w-[300px]">
              <Search size={18} className="text-gray-400 mr-2" />
              <input
                className="outline-none w-full"
                placeholder="Search..."
              />
            </div>

            <Bell className="cursor-pointer" />

          </div>
        </div>

        {/* CONTENT DYNAMIQUE */}
        <div className="p-6">
          <Outlet />
        </div>

      </div>
    </div>
  );
}