const orders = [
  {
    id: "#E00654",
    table: "Table 02",
    total: 12000,
    status: "Paid",
  },
  {
    id: "#E00655",
    table: "Table 05",
    total: 8500,
    status: "Pending",
  },
  {
    id: "#E00656",
    table: "Table 01",
    total: 15000,
    status: "Paid",
  },
  {
    id: "#E00657",
    table: "Table 07",
    total: 9500,
    status: "Pending",
  },
];

export default function PendingOrders() {
  return (
    <div className="p-6">

      {/* TITLE */}
      <div className="flex items-center justify-between mb-6">

        <h1 className="text-2xl font-bold">
          All Orders
        </h1>

        <button className="bg-[#D4AF37] text-white px-4 py-2 rounded-lg">
          View All
        </button>

      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">

        <table className="w-full text-left">

          {/* HEADER */}
          <thead className="bg-gray-100 text-gray-600 text-sm">
            <tr>
              <th className="p-4">Order ID</th>
              <th className="p-4">Table</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>

            {orders.map((order, index) => (
              <tr
                key={index}
                className="border-t hover:bg-gray-50 transition"
              >

                {/* ORDER ID */}
                <td className="p-4 font-semibold">
                  {order.id}
                </td>

                {/* TABLE */}
                <td className="p-4">
                  {order.table}
                </td>

                {/* PRICE */}
                <td className="p-4 font-semibold text-[#D4AF37]">
                  {order.total.toLocaleString()} FCFA
                </td>

                {/* STATUS */}
                <td className="p-4">

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      order.status === "Paid"
                        ? "bg-green-100 text-green-600"
                        : "bg-yellow-100 text-yellow-600"
                    }`}
                  >
                    {order.status}
                  </span>

                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}