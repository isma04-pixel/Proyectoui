"use client";
import { useSearchParams } from "next/navigation";
import { CheckCircle, XCircle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Suspense } from "react";

function OrderContent() {
  const searchParams = useSearchParams();
  const status = searchParams.get("id") ? "APPROVED" : "PENDING";

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] gap-6">
      {status === "APPROVED" ? (
        <>
          <CheckCircle size={80} className="text-green-500" />
          <h1 className="text-3xl font-bold">¡Pedido confirmado!</h1>
          <p className="text-gray-500">Tu pago fue procesado exitosamente.</p>
        </>
      ) : (
        <>
          <XCircle size={80} className="text-yellow-500" />
          <h1 className="text-3xl font-bold">Pago pendiente</h1>
          <p className="text-gray-500">Tu pedido está siendo procesado.</p>
        </>
      )}
      <Link href="/">
        <Button>Volver a la tienda</Button>
      </Link>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense>
      <OrderContent />
    </Suspense>
  );
}