"use client";

import Link from "next/link";
import { Instagram, MessageCircle } from "lucide-react";

const FloatingButtons = () => {
  return (
    <div className="fixed bottom-5 right-5 flex flex-col gap-4 z-50">
      
      <Link
        href="https://wa.me/573106876063"
        target="_blank"
        className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-xl transition-all duration-300 hover:scale-110"
      >
        <MessageCircle size={28} />
      </Link>

      <Link
        href="https://www.instagram.com/rica.mantequilla/"
        target="_blank"
        className="bg-pink-500 hover:bg-pink-600 text-white p-4 rounded-full shadow-xl transition-all duration-300 hover:scale-110"
      >
        <Instagram size={28} />
      </Link>
    </div>
  );
};

export default FloatingButtons;