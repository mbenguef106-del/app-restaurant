import { useState } from "react"

export default function Statistics() {
  const [filter, setFilter] = useState("today")

  return (
    <div className="min-h-screen bg-[#f8f5f0] p-4 md:p-8">

      {/* TOP BAR */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between bg-white p-4 rounded-2xl shadow-sm">

        {/* TITLE */}
        <h1 className="text-xl md:text-2xl font-bold">
          Manager Dashboard
        </h1>

        {/* FILTERS */}
        <div className="flex flex-wrap gap-2">

          <button
            onClick={() => setFilter("today")}
            className={`px-4 py-2 rounded-xl text-sm font-semibold ${
              filter === "today"
                ? "bg-[#D4AF37] text-white"
                : "bg-gray-100"
            }`}
          >
            Aujourd’hui
          </button>

          <button
            onClick={() => setFilter("week")}
            className={`px-4 py-2 rounded-xl text-sm font-semibold ${
              filter === "week"
                ? "bg-[#D4AF37] text-white"
                : "bg-gray-100"
            }`}
          >
            Cette semaine
          </button>

          <button
            onClick={() => setFilter("month")}
            className={`px-4 py-2 rounded-xl text-sm font-semibold ${
              filter === "month"
                ? "bg-[#D4AF37] text-white"
                : "bg-gray-100"
            }`}
          >
            Ce mois
          </button>

          <button
            onClick={() => setFilter("year")}
            className={`px-4 py-2 rounded-xl text-sm font-semibold ${
              filter === "year"
                ? "bg-[#D4AF37] text-white"
                : "bg-gray-100"
            }`}
          >
            Années
          </button>

        </div>
      </div>

      {/* CONTENT */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* TOTAL REVENU */}
        <div className="bg-white p-6 rounded-2xl shadow-sm">

          <h2 className="text-gray-500 mb-4">
            Total Revenu
          </h2>

          <div className="flex items-center justify-center">

            <svg
              width="160"
              height="160"
              viewBox="0 0 36 36"
              className="-rotate-90"
            >

              {/* PARFUM */}
              <circle
                cx="18"
                cy="18"
                r="15.915"
                fill="transparent"
                stroke="#D4AF37"
                strokeWidth="3"
                strokeDasharray="50 100"
              />

              {/* OUD */}
              <circle
                cx="18"
                cy="18"
                r="15.915"
                fill="transparent"
                stroke="#8B5E3C"
                strokeWidth="3"
                strokeDasharray="30 100"
                strokeDashoffset="-50"
              />

              {/* HUILE */}
              <circle
                cx="18"
                cy="18"
                r="15.915"
                fill="transparent"
                stroke="#3B82F6"
                strokeWidth="3"
                strokeDasharray="20 100"
                strokeDashoffset="-80"
              />

              {/* TEXT */}
              <text
                x="18"
                y="19"
                textAnchor="middle"
                className="fill-black text-[3px] font-bold rotate-90"
                transform="rotate(90 18 18)"
              >
                125k
              </text>

            </svg>

          </div>

          {/* LEGEND */}
          <div className="flex justify-center gap-4 mt-4 text-xs">

            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#D4AF37]"></span>
              <span>Parfums</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#8B5E3C]"></span>
              <span>Oud</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#3B82F6]"></span>
              <span>Huile</span>
            </div>

          </div>

        </div>

        {/* TOTAL SOLDE */}
        <div className="bg-white p-6 rounded-2xl shadow-sm">

          <h2 className="text-gray-500 mb-4">
            Total Solde
          </h2>

          <p className="text-3xl font-bold text-[#D4AF37] mb-4">
            320 000 FCFA
          </p>

          <div className="space-y-4">

            {/* INCOME */}
            <div className="flex items-center justify-between bg-green-50 p-3 rounded-xl">

              <div className="flex items-center gap-3">

                <img
                  src="https://i.pinimg.com/736x/e8/22/d3/e822d3a56e91ba588ccce395ed515bea.jpg"
                  alt=""
                  className="w-10 h-10 rounded-lg object-cover"
                />

                <div>
                  <p className="font-semibold text-sm">
                    Total Income
                  </p>

                  <p className="text-sm">
                    180 000 FCFA
                  </p>
                </div>

              </div>

              <p className="text-green-600 font-bold">
                +20%
              </p>

            </div>

            {/* EXPENSE */}
            <div className="flex items-center justify-between bg-red-50 p-3 rounded-xl">

              <div className="flex items-center gap-3">

                <img
                  src="https://i.pinimg.com/736x/ab/25/21/ab25215cb6383d3f25cfed4a32e61cb5.jpg"
                  alt=""
                  className="w-10 h-10 rounded-lg object-cover"
                />

                <div>
                  <p className="font-semibold text-sm">
                    Total Expense
                  </p>

                  <p className="text-sm">
                    -60 000 FCFA
                  </p>
                </div>

              </div>

              <p className="text-red-500 font-bold">
                +30%
              </p>

            </div>

          </div>

        </div>

        {/* REGLAGE QUOTIDIEN */}
        <div className="bg-white p-6 rounded-2xl shadow-sm">

          <h2 className="text-gray-500 mb-4">
            Réglage Quotidien
          </h2>

          <div className="flex gap-4">

            {/* Y AXIS */}
            <div className="flex flex-col justify-between text-xs text-gray-400 h-32">
              <span>200k</span>
              <span>150k</span>
              <span>100k</span>
              <span>50k</span>
              <span>5k</span>
            </div>

            {/* CHART */}
            <div className="flex-1">

              <svg viewBox="0 0 100 40" className="w-full h-32">

                <defs>
                  <linearGradient
                    id="gradient"
                    x1="0"
                    x2="0"
                    y1="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#D4AF37"
                      stopOpacity="0.4"
                    />

                    <stop
                      offset="100%"
                      stopColor="#D4AF37"
                      stopOpacity="0"
                    />
                  </linearGradient>
                </defs>

                {/* AREA */}
                <polygon
                  points="0,30 10,20 20,25 30,10 40,15 50,5 60,18 70,12 80,20 90,10 100,15 100,40 0,40"
                  fill="url(#gradient)"
                />

                {/* LINE */}
                <polyline
                  fill="none"
                  stroke="#D4AF37"
                  strokeWidth="2"
                  points="0,30 10,20 20,25 30,10 40,15 50,5 60,18 70,12 80,20 90,10 100,15"
                />

              </svg>

            </div>

          </div>

        </div>

        {/* TOP PRODUCTS */}
        <div className="bg-white p-6 rounded-2xl shadow-sm">

          <h2 className="text-gray-500 mb-4">
            Meilleurs Produits
          </h2>

          <div className="space-y-4">

            {/* ITEM 1 */}
            <div className="flex items-center justify-between border-b pb-3">

              <div className="flex items-center gap-3">

                <img
                  src="https://images.unsplash.com/photo-1604908177522-040b6e5f1c5f"
                  alt=""
                  className="w-12 h-12 rounded-xl object-cover"
                />

                <div>
                  <p className="font-semibold">
                    Luxury Gold
                  </p>

                  <p className="font-bold text-[#D4AF37]">
                    25 000 FCFA
                  </p>
                </div>

              </div>

              <p className="text-xs text-gray-500">
                120 cmd
              </p>

            </div>

            {/* ITEM 2 */}
            <div className="flex items-center justify-between border-b pb-3">

              <div className="flex items-center gap-3">

                <img
                  src="https://images.unsplash.com/photo-1594035910387-fea47794261f"
                  alt=""
                  className="w-12 h-12 rounded-xl object-cover"
                />

                <div>
                  <p className="font-semibold">
                    Rose Elixir
                  </p>

                  <p className="font-bold text-[#D4AF37]">
                    18 000 FCFA
                  </p>
                </div>

              </div>

              <p className="text-xs text-gray-500">
                98 cmd
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}