import { useState } from "react"
import { ChevronRight, LogOut, Pencil, Trash2 } from "lucide-react"

export default function EmployeesManagement() {
  const [active] = useState("management")
 

  const employees = [
    { id: "EMP001", name: "Awa Diop" },
    { id: "EMP002", name: "Moussa Fall" },
    { id: "EMP003", name: "Fatou Ndiaye" },
    { id: "EMP004", name: "Ibrahima Ba" },
    { id: "EMP005", name: "Khady Sow" },
    { id: "EMP006", name: "Omar Diallo" },
    { id: "EMP007", name: "Mariama Kane" },
    { id: "EMP008", name: "Adama Sy" },
  ]

  return (
    <div className="min-h-screen bg-[#f8f5f0] p-4 md:p-8">

      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6">

        {/* LEFT SIDEBAR (SAME AS SETTINGS) */}
        <div className="rounded-3xl bg-white p-6 shadow-sm">

          {/* PROFILE */}
          <div className="flex flex-col items-center border-b pb-6">

            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop"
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

            <button className="flex w-full items-center justify-between rounded-2xl bg-[#faf7ef] px-4 py-4">
              <span>Personal Information</span>
              <ChevronRight size={18} />
            </button>

            <button className="flex w-full items-center justify-between rounded-2xl bg-[#D4AF37] text-white px-4 py-4">
              <span>Employers Management</span>
              <ChevronRight size={18} />
            </button>

            <button className="flex w-full items-center justify-between rounded-2xl bg-[#faf7ef] px-4 py-4">
              <span>Opening Hours</span>
              <ChevronRight size={18} />
            </button>

            <button className="flex w-full items-center justify-between rounded-2xl bg-[#faf7ef] px-4 py-4">
              <span>Login & Password</span>
              <ChevronRight size={18} />
            </button>

            <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-red-50 px-4 py-4 text-red-500">
              <LogOut size={18} />
              Logout
            </button>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="rounded-3xl bg-white p-6 shadow-sm">

          <div className="flex items-center justify-between mb-6">

            <h1 className="text-3xl font-bold">
              Employers Management
            </h1>

            <button className="px-5 py-2 rounded-xl bg-[#D4AF37] text-white font-semibold">
              Add Employee
            </button>

          </div>

          {/* TABLE */}
          <div className="overflow-x-auto">

            <table className="w-full border-collapse">

              <thead>
                <tr className="text-left text-gray-500 border-b">
                  <th className="p-3">Employee</th>
                  <th className="p-3">ID</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>

              <tbody>
                {employees.map((emp) => (
                  <tr key={emp.id} className="border-b hover:bg-[#faf7ef]">

                    {/* NAME */}
                    <td className="p-3 font-semibold">
                      {emp.name}
                    </td>

                    {/* ID */}
                    <td className="p-3 text-gray-500">
                      {emp.id}
                    </td>

                    {/* ACTIONS */}
                    <td className="p-3 flex gap-3">

                      <button className="h-9 w-9 flex items-center justify-center rounded-lg bg-blue-50 text-blue-500">
                        <Pencil size={16} />
                      </button>

                      <button className="h-9 w-9 flex items-center justify-center rounded-lg bg-red-50 text-red-500">
                        <Trash2 size={16} />
                        
                      </button>

                    </td>

                  </tr>
                ))}
              </tbody>

            </table>

          </div>

        </div>

      </div>
      
    </div>
  )
}