import { useState } from "react";

export default function Orders() {

  // FORM DATA
  const [form, setForm] = useState({
    customer: "",
    city: "",
    address: "",
    phone: "",
    orderId: "",
  });

  // LISTE COMMANDES
  const [orders, setOrders] = useState([]);

  // HANDLE INPUT
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // SUBMIT
  const handleSubmit = () => {
    if (!form.customer || !form.phone) return;

    setOrders([
      ...orders,
      {
        ...form,
        id: Date.now(),
      },
    ]);

    // RESET
    setForm({
      customer: "",
      city: "",
      address: "",
      phone: "",
      orderId: "",
    });
  };

  return (
    <div className="p-6  gap-6">

      {/* LEFT = FORM */}
      <div className="w-[40%] bg-white p-6 rounded-xl shadow">

        <h2 className="text-xl font-bold mb-4">
          Customer Info
        </h2>

        <div className="flex flex-col gap-3">

          <input
            name="customer"
            value={form.customer}
            onChange={handleChange}
            placeholder="Recipient Name"
            className="border p-2 rounded-lg"
          />

          <input
            name="city"
            value={form.city}
            onChange={handleChange}
            placeholder="City"
            className="border p-2 rounded-lg"
          />

          <input
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Address"
            className="border p-2 rounded-lg"
          />

          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Phone Number"
            className="border p-2 rounded-lg"
          />

          <input
            name="orderId"
            value={form.orderId}
            onChange={handleChange}
            placeholder="Customer ID"
            className="border p-2 rounded-lg"
          />

          <button
            onClick={handleSubmit}
            className="bg-[#D4AF37] text-white py-2 rounded-lg mt-2"
          >
            Save Order
          </button>

        </div>
      </div>

      {/* RIGHT = LIST */}
      <div className="w-[60%] bg-white p-6 rounded-xl shadow">

        <h2 className="text-xl font-bold mb-4">
          Orders List
        </h2>

        {orders.length === 0 ? (
          <p className="text-gray-400">
            No orders yet
          </p>
        ) : (
          orders.map((order) => (
            <div
              key={order.id}
              className="border p-4 rounded-lg mb-3"
            >
              <p><strong>Name:</strong> {order.customer}</p>
              <p><strong>City:</strong> {order.city}</p>
              <p><strong>Address:</strong> {order.address}</p>
              <p><strong>Phone:</strong> {order.phone}</p>
              <p><strong>ID:</strong> {order.orderId}</p>
            </div>
          ))
        )}

      </div>

    </div>
  );
}