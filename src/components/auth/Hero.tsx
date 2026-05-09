
import { useEffect, useState } from "react";
import { IoLogoStencil } from "react-icons/io5";

export default function Hero() {
  const images = [
    "https://images.pexels.com/photos/31612020/pexels-photo-31612020.jpeg",
    "https://images.pexels.com/photos/12456274/pexels-photo-12456274.jpeg",
    "https://images.pexels.com/photos/19666195/pexels-photo-19666195.jpeg?cs=srgb&dl=pexels-jonathanborba-19666195.jpg&fm=jpg&_gl=1*1i4sg96*_ga*NzU4MTYyNi4xNzYxNzcyMjk4*_ga_8JE65Q40S6*czE3NzcwNTY4MDQkbzE3JGcxJHQxNzc3MDU3ODI5JGo2MCRsMCRoMA..",
  ];

  const [current, setCurrent] = useState(0);

  // Changer image toutes les 3 secondes
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="relative w-full h-screen bg-cover bg-center flex items-center justify-center duration-700"
      style={{
        backgroundImage: `url(${images[current]})`,
      }}
    >
      {/* Overlay sombre */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Contenu centré */}
      <div className="relative z-10 flex flex-col items-center text-center text-white px-4">
        {/* Icône */}
        <IoLogoStencil className="text-8xl text-[#D4AF37] mb-6" />

        {/* Nom */}
        <h1 className="text-5xl font-bold">
          SAFUL Parfums
        </h1>
      </div>

      {/* Cercles orange */}
      <div className="absolute bottom-10 flex gap-4 z-10">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-4 h-4 rounded-full border-2 border-[#D4AF37] ${
              current === index
                ? "bg-[#D4AF37]"
                : "bg-transparent"
            }`}
          ></button>
        ))}
      </div>
    </section>
  );
}