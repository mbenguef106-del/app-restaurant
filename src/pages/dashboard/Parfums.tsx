import { useState } from "react";
import { Star } from "lucide-react";

import { products } from "../../data/products";
import { NavLink } from "react-router-dom";
type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  rating: number;
};

type CartItem = Product & {
  qty: number;
};

export default function Parfums() {

 const [cart, setCart] = useState<CartItem[]>([]);

  // AJOUTER AU PANIER
  const addToCart = (product: Product) => {
    setCart((prev) => {
      const exist = prev.find((item) => item.id === product.id);

      if (exist) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }

      return [...prev, { ...product, qty: 1 }];
    });
  };

  // AUGMENTER QUANTITÉ
 const increase = (id: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, qty: item.qty + 1 }
          : item
      )
    );
  };

  // DIMINUER QUANTITÉ
 const decrease = (id: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, qty: item.qty - 1 }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  return (
    <div className="flex gap-6 p-6">

      {/* LEFT */}
      <div className="w-[70%]">

        <h1 className="text-3xl font-bold mb-6">
          Collection Parfums
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

          {products.map((item, index) => (
            <div
              key={item.id ?? index}
              className="bg-white rounded-2xl shadow-sm p-4 hover:shadow-lg transition"
            >

              <img
                src={item.image}
                alt={item.name}
                className="w-full h-52 object-cover rounded-xl mb-3"
              />

              <h2 className="text-lg font-bold">
                {item.name}
              </h2>

              <p className="text-[#D4AF37] font-semibold mb-1">
                {item.price} FCFA
              </p>

              <p className="text-gray-500 text-sm mb-3">
                {item.description}
              </p>

              {/* ÉTOILES */}
              <div className="flex gap-1 mb-4">
                {[...Array(item.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* BUTTON */}
              <button
                onClick={() => addToCart(item)}
                className="w-full bg-[#D4AF37] hover:bg-[#c49b2e] text-white py-2 rounded-xl transition"
              >
                Ajouter au panier
              </button>

            </div>
          ))}

        </div>
      </div>

      {/* RIGHT */}
     {/* RIGHT */}
<div className="w-[32%] bg-white rounded-2xl shadow-sm p-5 flex flex-col">

  <h2 className="text-2xl font-bold mb-6">
    Order E470945
  </h2>

  {/* PRODUITS */}
  <div className="flex flex-col gap-4">

    {cart.length === 0 ? (
      <p className="text-gray-400">
        Aucun parfum ajouté
      </p>
    ) : (
      cart.map((item) => (
        <div
          key={item.id}
          className="flex items-center justify-between border-b pb-4"
        >

          {/* IMAGE + INFO */}
          <div className="flex items-center gap-3">

            <img
              src={item.image}
              alt={item.name}
              className="w-16 h-16 object-cover rounded-xl"
            />

            <div>
              <h3 className="font-semibold text-sm">
                {item.name}
              </h3>

              <p className="text-[#D4AF37] font-bold text-sm">
                {item.price} FCFA
              </p>
            </div>

          </div>

          {/* QUANTITÉ */}
          <div className="flex items-center gap-2">

            <button
              onClick={() => decrease(item.id)}
              className="w-7 h-7 rounded-full bg-gray-200 hover:bg-gray-300"
            >
              -
            </button>

            <span className="font-semibold">
              {item.qty}
            </span>

            <button
              onClick={() => increase(item.id)}
              className="w-7 h-7 rounded-full bg-[#D4AF37] text-white hover:bg-[#c49b2e]"
            >
              +
            </button>

          </div>

        </div>
      ))
    )}

  </div>

  {/* CALCULS */}
  <div className="mt-8 border-t pt-5">

    {/* SUBTOTAL */}
    <div className="flex justify-between mb-3 text-sm">
      <span className="text-gray-500">
        Subtotal
      </span>

      <span className="font-semibold">
        {cart.reduce(
          (acc, item) => acc + item.price * item.qty,
          0
        )} FCFA
      </span>
    </div>

    {/* TAX */}
    <div className="flex justify-between mb-3 text-sm">
      <span className="text-gray-500">
        Tax
      </span>

      <span className="font-semibold">
        2000 FCFA
      </span>
    </div>

    {/* DELIVERY */}
    <div className="flex justify-between mb-4 text-sm">
      <span className="text-gray-500">
        Charges
      </span>

      <span className="font-semibold">
        3000 FCFA
      </span>
    </div>

    {/* TOTAL */}
    <div className="border-t pt-4 flex justify-between items-center">

      <h3 className="text-lg font-bold">
        Total
      </h3>

      <p className="text-xl font-bold text-[#D4AF37]">
        {cart.reduce(
          (acc, item) => acc + item.price * item.qty,
          0
        ) + 2000 + 3000} FCFA
      </p>

    </div>

    {/* BUTTON */}
    <NavLink
      to="/dashboard/place-order"
      className="mt-6 w-full bg-[#D4AF37] hover:bg-[#c49b2e] text-white py-3 rounded-xl flex justify-center font-semibold transition"
    >
      Place Order
    </NavLink>

  </div>

</div>

    </div>
  );
}