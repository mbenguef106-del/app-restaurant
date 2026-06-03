import { useState } from "react"
import { ArrowLeft, Upload } from "lucide-react"
import { useNavigate } from "react-router-dom"

export default function EditClient() {
  const navigate = useNavigate()

  const [preview, setPreview] = useState<string | null>(
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop"
  )

  const [showPopup, setShowPopup] = useState(false)

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setPreview(URL.createObjectURL(file))
    }
  }

  return (
    <div className="min-h-screen bg-[#f8f5f0] p-4 md:p-8">

      {/* TOP */}
      <div className="mb-6 flex items-center gap-4">

        <button
          onClick={() => navigate(-1)}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#D4AF37] text-white"
        >
          <ArrowLeft size={20} />
        </button>

        <h1 className="text-3xl font-bold">
          Add Client
        </h1>

      </div>

      {/* CONTAINER */}
      <div className="mx-auto max-w-4xl rounded-3xl bg-white p-6 shadow-sm md:p-8">

        {/* IMAGE */}
        <div className="mb-10 flex justify-center">

          <label
            htmlFor="uploadClient"
            className="flex h-44 w-44 cursor-pointer items-center justify-center overflow-hidden rounded-3xl border-2 border-dashed border-[#D4AF37] bg-[#faf7ef]"
          >
            {preview ? (
              <img
                src={preview}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center text-[#D4AF37]">
                <Upload size={35} />
                <span className="mt-3 font-semibold">
                  Ajouter Photo
                </span>
              </div>
            )}
          </label>

          <input
            id="uploadClient"
            type="file"
            accept="image/*"
            hidden
            onChange={handleImage}
          />
        </div>

        {/* FORM */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

          <input className="rounded-xl border p-3" defaultValue="CLT001" placeholder="Client ID" />
          <input className="rounded-xl border p-3" defaultValue="Fatimah Ndiaye" placeholder="Nom" />
          <input className="rounded-xl border p-3" defaultValue="fatimah@gmail.com" placeholder="Email" />
          <input className="rounded-xl border p-3" defaultValue="+221 77 000 00 00" placeholder="Téléphone" />

          <select className="rounded-xl border p-3" defaultValue="Femme">
            <option>Homme</option>
            <option>Femme</option>
          </select>

          <input className="rounded-xl border p-3" defaultValue="Dakar" placeholder="Ville" />

        </div>

        <textarea
          className="mt-6 w-full rounded-xl border p-3"
          rows={4}
          defaultValue="Sacré-Cœur 3, Dakar, Sénégal"
        />

        {/* SAVE BUTTON */}
        <div className="mt-10 flex justify-center">
          <button
            onClick={() => setShowPopup(true)}
            className="rounded-xl bg-[#D4AF37] px-10 py-3 font-semibold text-white hover:bg-[#c89f2d]"
          >
            Save Client
          </button>
        </div>

      </div>

      {/* POPUP DELETE */}
      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

          <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-lg">

            <div className="flex justify-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-100">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/6861/6861362.png"
                  className="h-10 w-10"
                />
              </div>
            </div>

            <h2 className="mt-6 text-center text-2xl font-bold">
              Delete Client ?
            </h2>

            <p className="mt-3 text-center text-gray-500">
              Êtes-vous sûr de supprimer ce client ?
            </p>

            <div className="mt-8 flex gap-4">

              <button
                onClick={() => setShowPopup(false)}
                className="flex-1 rounded-xl border py-3 font-semibold"
              >
                Non
              </button>

              <button className="flex-1 rounded-xl bg-red-500 py-3 font-semibold text-white">
                Oui
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  )
}