
import { Search, Bell } from "lucide-react";

export default function Header() {
  return (
    <div className="bg-white px-8 py-4 flex justify-between shadow">

      <h1 className="text-2xl font-bold">
        Dashboard
      </h1>

      <div className="flex items-center gap-4">

        <div className="flex items-center border px-4 py-2 rounded-lg">
          <Search size={18} className="mr-2 text-gray-400" />
          <input placeholder="Search..." className="outline-none" />
        </div>

        <Bell />

      </div>
    </div>
  );
}