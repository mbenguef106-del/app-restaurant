import { useState } from "react"
import { Pencil, Trash2 } from "lucide-react"
import { useNavigate } from "react-router-dom"

export default function Products() {
  const navigate = useNavigate()

  const [products, setProducts] = useState([
    {
      id: "PR001",
      name: "Oud Royal",
      stock: "En stock",
      quality: "Premium",
      price: "25 000 FCFA",
      image:
        "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800",
    },

    {
      id: "PR002",
      name: "Rose Velvet",
      stock: "En stock",
      quality: "Haute",
      price: "18 000 FCFA",
      image:
        "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800",
    },

    {
      id: "PR003",
      name: "Golden Musk",
      stock: "En stock",
      quality: "Moyenne",
      price: "2 000 FCFA",
      image:
        "https://i.pinimg.com/1200x/12/38/39/12383905e9f8839d211b5e7a81db3afc.jpg",
    },

    {
      id: "PR004",
      name: "Night Secret",
      stock: "En stock",
      quality: "Luxury",
      price: "30 000 FCFA",
      image:
        "https://images.unsplash.com/photo-1587017539504-67cfbddac569?q=80&w=800",
    },

    {
      id: "PR005",
      name: "Amber Touch",
      stock: "En stock",
      quality: "Premium",
      price: "27 000 FCFA",
      image:
        "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800",
    },

    {
      id: "PR006",
      name: "White Jasmine",
      stock: "En stock",
      quality: "Standard",
      price: "16 000 FCFA",
      image:
        "https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=800",
    },

    {
      id: "PR007",
      name: "Soft Vanilla",
      stock: "En stock",
      quality: "Simple",
      price: "4 000 FCFA",
      image:
        "https://i.pinimg.com/1200x/f3/40/dc/f340dc9d81901b12618ed497fcc371b6.jpg",
    },
  ])

  const [showDelete, setShowDelete] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)

  const handleDelete = () => {
    setProducts(
      products.filter((product) => product.id !== selectedProduct.id)
    )

    setShowDelete(false)
  }

  return (
    <div className="min-h-screen bg-[#f8f5f0] p-4 md:p-8 relative">

      {/* HEADER */}
      <div className="mb-6 flex items-center justify-between rounded-2xl bg-white p-5 shadow-sm">

        <div>
          <h1 className="text-2xl font-bold">
            Products
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Gestion des produits parfums
          </p>
        </div>

        {/* BUTTON */}
        <button
          onClick={() => navigate("/dashboard/add-product")}
          className="rounded-xl bg-[#D4AF37] px-5 py-3 font-semibold text-white hover:bg-[#c49b2e]"
        >
          Add Product
        </button>

      </div>

      {/* TABLE */}
      <div className="overflow-x-auto rounded-2xl bg-white p-5 shadow-sm">

        {/* HEADER */}
        <div className="grid min-w-[1000px] grid-cols-6 border-b pb-4 text-sm font-semibold text-gray-500">

          <span>Produit</span>
          <span>Status</span>
          <span>Produit ID</span>
          <span>Qualité</span>
          <span>Prix</span>
          <span>Action</span>

        </div>

        {/* BODY */}
        <div>

          {products.map((product) => (
            <div
              key={product.id}
              className="grid min-w-[1000px] grid-cols-6 items-center border-b py-4"
            >

              {/* PRODUCT */}
              <div className="flex items-center gap-3">

                <img
                  src={product.image}
                  alt={product.name}
                  className="h-14 w-14 rounded-xl object-cover"
                />

                <p className="font-semibold">
                  {product.name}
                </p>

              </div>

              {/* STATUS */}
              <div>

                <span className="rounded-full bg-green-100 px-4 py-2 text-xs font-semibold text-green-600">
                  {product.stock}
                </span>

              </div>

              {/* ID */}
              <div className="font-semibold text-gray-600">
                {product.id}
              </div>

              {/* QUALITY */}
              <div>

                <span className="rounded-full bg-[#f7f1df] px-4 py-2 text-xs font-semibold text-[#D4AF37]">
                  {product.quality}
                </span>

              </div>

              {/* PRICE */}
              <div className="font-bold text-[#D4AF37]">
                {product.price}
              </div>

              {/* ACTION */}
              <div className="flex items-center gap-3">

                <button className="rounded-lg bg-blue-100 p-2 text-blue-600 hover:bg-blue-200">
                  <Pencil size={18} />
                </button>

                <button
                  onClick={() => {
                    setSelectedProduct(product)
                    setShowDelete(true)
                  }}
                  className="rounded-lg bg-red-100 p-2 text-red-500 hover:bg-red-200"
                >
                  <Trash2 size={18} />
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>

      {/* DELETE MODAL */}
      {showDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

          <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-lg">

            {/* ICON */}
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">

              <div className="text-3xl text-red-500">
                ⚠
              </div>

            </div>

            {/* TITLE */}
            <h2 className="mb-2 text-2xl font-bold">
              Delete this product?
            </h2>

            {/* TEXT */}
            <p className="mb-8 text-gray-500">
              Êtes-vous sûr de supprimer ce produit ?
            </p>

            {/* BUTTONS */}
            <div className="flex gap-4">

              <button
                onClick={() => setShowDelete(false)}
                className="flex-1 rounded-xl border py-3 font-semibold"
              >
                Non
              </button>

              <button
                onClick={handleDelete}
                className="flex-1 rounded-xl bg-red-500 py-3 font-semibold text-white hover:bg-red-600"
              >
                Oui
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  )
}