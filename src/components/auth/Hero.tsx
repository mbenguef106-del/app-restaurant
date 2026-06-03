import { useEffect, useState } from "react"
import { IoLogoStencil } from "react-icons/io5"
import { Link } from "react-router-dom"

export default function Hero() {
  const images = [
    "https://images.pexels.com/photos/31612020/pexels-photo-31612020.jpeg",
    "https://images.pexels.com/photos/12456274/pexels-photo-12456274.jpeg",
    "https://images.pexels.com/photos/19666195/pexels-photo-19666195.jpeg?cs=srgb&dl=pexels-jonathanborba-19666195.jpg&fm=jpg&_gl=1*1i4sg96*_ga*NzU4MTYyNi4xNzYxNzcyMjk4*_ga_8JE65Q40S6*czE3NzcwNTY4MDQkbzE3JGcxJHQxNzc3MDU3ODI5JGo2MCRsMCRoMA..",
  ]

  const [current, setCurrent] = useState(0)

  // Changer image toutes les 3 secondes
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section
      className="relative flex flex-col gap-12 h-screen w-full items-center justify-center bg-cover bg-center duration-700"
      style={{
        backgroundImage: `url(${images[current]})`,
      }}
    >
      {/* Overlay sombre */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Contenu centré */}
      <div className=" z-10 flex flex-col items-center px-4 text-center text-white">
        {/* Icône */}
        <IoLogoStencil className="mb-6 text-8xl text-[#D4AF37]" />

        {/* Nom */}
        <h1 className="text-5xl font-bold">SAFUL Parfums</h1>
      </div>
      <div className=" z-10">
        <Link
          to="/login"
          className="rounded bg-[#D4AF37] px-6 py-2 text-white"
        >
          Go to Login
        </Link>
      </div>

      {/* Cercles orange */}
      <div className="absolute bottom-10 z-10 flex gap-4">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-4 w-4 rounded-full border-2 border-[#D4AF37] ${
              current === index ? "bg-[#D4AF37]" : "bg-transparent"
            }`}
          ></button>
        ))}
      </div>
    </section>
  )
}
