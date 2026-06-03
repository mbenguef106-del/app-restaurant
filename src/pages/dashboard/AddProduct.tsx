import { useState } from "react"
import { Upload } from "lucide-react"

export default function AddProduct() {
  const [preview, setPreview] = useState<string | null>(null)

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]

    if (file) {
      setPreview(URL.createObjectURL(file))
    }
  }

  return (
    <div className="min-h-screen bg-[#f8f5f0] p-4 md:p-8">

      {/* TOP BAR */}
      <div className="mb-6 rounded-2xl bg-white p-5 shadow-sm">

        <h1 className="text-2xl font-bold">
          Add Products
        </h1>

      </div>

      {/* CONTAINER */}
      <div className="mx-auto max-w-4xl rounded-3xl bg-white p-6 shadow-sm md:p-8">

        {/* IMAGE UPLOAD */}
        <div className="mb-10 flex flex-col items-center justify-center">

          <label
            htmlFor="image"
            className="flex h-40 w-40 cursor-pointer items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-[#D4AF37] bg-[#faf7ef]"
          >

            {preview ? (
              <img
                src={preview}
                alt=""
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center text-[#D4AF37]">

                <Upload size={30} />

                <span className="mt-2 text-sm font-medium">
                  Upload Image
                </span>

              </div>
            )}

          </label>

          <input
            type="file"
            id="image"
            hidden
            onChange={handleImage}
          />

        </div>

        {/* FORM */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

          {/* PRODUCT NAME */}
          <div className="flex flex-col gap-2">

            <label className="text-sm font-semibold">
              Product Name
            </label>

            <input
              type="text"
              placeholder="Nom du produit"
              className="rounded-xl border p-3 outline-none"
            />

          </div>

          {/* PRODUCT ID */}
          <div className="flex flex-col gap-2">

            <label className="text-sm font-semibold">
              Product ID
            </label>

            <input
              type="text"
              placeholder="PR001"
              className="rounded-xl border p-3 outline-none"
            />

          </div>

          {/* CATEGORY */}
          <div className="flex flex-col gap-2">

            <label className="text-sm font-semibold">
              Category
            </label>

            <select className="rounded-xl border p-3 outline-none">

              <option>Choisir catégorie</option>
              <option>Luxury</option>
              <option>Floral</option>
              <option>Musk</option>
              <option>Premium</option>

            </select>

          </div>

          {/* STATUS */}
          <div className="flex flex-col gap-2">

            <label className="text-sm font-semibold">
              Status
            </label>

            <select className="rounded-xl border p-3 outline-none">

              <option>En stock</option>
              <option>Rupture</option>

            </select>

          </div>

          {/* PRICE */}
          <div className="flex flex-col gap-2">

            <label className="text-sm font-semibold">
              Price
            </label>

            <input
              type="number"
              placeholder="Prix"
              className="rounded-xl border p-3 outline-none"
            />

          </div>

          {/* QUALITY */}
          <div className="flex flex-col gap-2">

            <label className="text-sm font-semibold">
              Quality
            </label>

            <select className="rounded-xl border p-3 outline-none">

              <option>Choisir qualité</option>
              <option>Simple</option>
              <option>Standard</option>
              <option>Premium</option>
              <option>Luxury</option>

            </select>

          </div>

        </div>

        {/* BUTTON */}
        <div className="mt-8 flex justify-end">

          {/* SAVE PRODUCT POPUP */}
<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

  <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-lg">

   

    {/* OPTIONS */}
    <div className="grid grid-cols-2 gap-4">

      {/* CAMERA */}
      <button className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#D4AF37] p-6 hover:bg-[#faf7ef] transition">

        <img
          src="https://cdn-icons-png.flaticon.com/512/685/685655.png"
          alt=""
          className="w-14 h-14 mb-3"
        />

        <span className="font-semibold text-sm">
          Capturer Image
        </span>

      </button>

      {/* GALLERY */}
      <button className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#D4AF37] p-6 hover:bg-[#faf7ef] transition">

        <img
          src="https://cdn-icons-png.flaticon.com/512/337/337940.png"
          alt=""
          className="w-14 h-14 mb-3"
        />

        <span className="font-semibold text-sm">
          Sélectionner
        </span>

      </button>

    </div>
    

   
   

  </div>

</div>
        </div>

      </div>

    </div>
  )
}