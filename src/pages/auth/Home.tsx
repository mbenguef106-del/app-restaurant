

import Hero from "@/components/auth/Hero";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <main>
      <Hero  />

      <button
        onClick={() => navigate("/login")}
        className="mt-6 bg-orange-500 text-white px-6 py-2 rounded"
      >
        Go to Login
      </button>
    </main>
  );
}