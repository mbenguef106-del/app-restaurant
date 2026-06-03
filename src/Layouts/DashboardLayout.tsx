import { NavLink, Outlet } from "react-router-dom";
import {
  Sparkles,
  ShoppingBag,
  Users,
  Truck,
  BarChart3,
  Settings,
  LayoutDashboard,
  Search,
  Bell,
  Package,
} from "lucide-react";

export default function DashboardLayout() {
  const menuItems = [
    { path: "/dashboard/parfums", icon: Sparkles },
    { path: "/dashboard/statistics", icon: BarChart3 },
    { path: "/dashboard/commandes", icon: ShoppingBag },
    { path: "/dashboard/products", icon: Package },
    { path: "/dashboard/clients", icon: Users },
    { path: "/dashboard/livraisons", icon: Truck },
    { path: "/dashboard/settings", icon: Settings },
  ];

  return (
    <div className="flex min-h-screen bg-[#f8f5f0]">

      {/* SIDEBAR */}
      <div className="w-20 bg-white flex flex-col items-center py-6 gap-6 shadow-sm">
        
        <LayoutDashboard className="text-[#D4AF37]" size={28} />

        {menuItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={index}
              to={item.path}
              className={({ isActive }) =>
                `p-3 rounded-xl transition ${
                  isActive
                    ? "bg-[#D4AF37] text-white"
                    : "text-gray-600 hover:bg-[#f3ead7]"
                }`
              }
            >
              <Icon size={20} />
            </NavLink>
          );
        })}
      </div>

      {/* RIGHT */}
      <div className="flex-1 flex flex-col">

        {/* HEADER */}
        <div className="bg-white px-6 py-4 flex items-center justify-between shadow-sm">

          {/* LOGO + SEARCH */}
          <div className="flex items-center gap-5">

            <h1 className="text-2xl font-bold whitespace-nowrap">
              SAFUL<span className="text-[#D4AF37]"> Parfums</span>
            </h1>

            <div className="flex items-center border rounded-xl px-3 py-2 w-[400px] bg-gray-50">
              <Search size={16} className="text-gray-400 mr-2" />

              <input
                type="text"
                placeholder="Rechercher un parfum..."
                className="w-full outline-none text-sm bg-transparent"
              />
            </div>

          </div>

          {/* NOTIFICATION */}
          <div className="relative">
            <Bell className="cursor-pointer hover:text-[#D4AF37] transition" />
            
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </div>

        </div>

        {/* CONTENT */}
        <div className="p-6 flex-1 bg-[#f8f5f0]">
          <Outlet />
        </div>

      </div>
    </div>
  );
}