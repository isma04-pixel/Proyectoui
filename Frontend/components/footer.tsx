import Link from "next/link";
import { Instagram, MessageCircle } from "lucide-react";
import { Separator } from "./ui/separator";

const dataFooter = [
  {
    id: 1,
    name: "Sobre nosotros",
    link: "#",
  },
  {
    id: 2,
    name: "Productos",
    link: "#",
  },
  {
    id: 3,
    name: "Mi cuenta",
    link: "#",
  },
  {
    id: 4,
    name: "Política de privacidad",
    link: "#",
  },
];

const Footer = () => {
  return (
    <footer className="bg-black text-white mt-10">
      <div className="w-full max-w-screen-xl mx-auto px-4 py-10">
        <div className="grid md:grid-cols-3 gap-10">
          
          <div>
            <h2 className="text-2xl font-bold">
              Rica Mantequilla
            </h2>

            <p className="text-gray-400 mt-3 text-sm">
              Tu tienda online favorita para productos de calidad.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">
              Navegación
            </h3>

            <ul className="space-y-2 text-gray-400">
              {dataFooter.map((data) => (
                <li key={data.id}>
                  <Link
                    href={data.link}
                    className="hover:text-white transition"
                  >
                    {data.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">
              Contacto
            </h3>

            <div className="space-y-3 text-gray-400 text-sm">
              <p>WhatsApp: 310 6876063</p>

              <Link
                href="https://www.instagram.com/rica.mantequilla/"
                target="_blank"
                className="flex items-center gap-2 hover:text-pink-400 transition"
              >
                <Instagram size={18} />
                @rica.mantequilla
              </Link>

              <Link
                href="https://wa.me/573106876063"
                target="_blank"
                className="flex items-center gap-2 hover:text-green-400 transition"
              >
                <MessageCircle size={18} />
                WhatsApp
              </Link>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-gray-800" />

        <div className="text-center text-sm text-gray-500">
          © 2026 Rica Mantequilla. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;