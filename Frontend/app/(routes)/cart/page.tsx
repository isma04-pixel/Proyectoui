"use client";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/hooks/use-cart";
import { formatPrice } from "@/lib/formatPrice";
import CartItem from "./components/cart-item";
import { createWompiPayment } from "@/api/payment";

export default function Page() {
  const { items, removeAll } = useCart();
  const totalPrice = items.reduce((total, product) => total + product.price, 0);

  const buyWompi = () => {
    if (items.length === 0) return;

    try {
      const payment = createWompiPayment(items);
      console.log("Payment data:", payment);
      console.log("Public key:", process.env.NEXT_PUBLIC_WOMPI_PUBLIC_KEY);
      console.log("Integrity key:", process.env.NEXT_PUBLIC_WOMPI_INTEGRITY_KEY);

      const form = document.createElement("form");
      form.method = "GET";
      form.action = "https://checkout.wompi.co/p/";

      const fields: Record<string, string> = {
        "public-key": payment.publicKey,
        currency: payment.currency,
        "amount-in-cents": payment.amountInCents.toString(),
        reference: payment.reference,
        "signature:integrity": payment.signature,
        "redirect-url": payment.redirectUrl,
      };

      Object.entries(fields).forEach(([key, value]) => {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = key;
        input.value = value;
        form.appendChild(input);
      });

      document.body.appendChild(form);
      removeAll();
      form.submit();
    } catch (error) {
      console.error("Error en pago:", error);
    }
  };

  return (
    <div className="max-w-6xl px-4 py-16 mx-auto sm:px-6 lg:px-8 lg:min-h-[80vh]">
      <h1 className="mb-5 text-3xl font-bold">Carro de compra</h1>
      <div className="grid sm:grid-cols-2 sm:gap-5">
        <div>
          {items.length === 0 && <p>No hay productos en el carrito</p>}
          <ul>
            {items.map((item) => (
              <CartItem key={item.id} product={item} />
            ))}
          </ul>
        </div>
        <div className="max-w-xl">
          <div className="p-6 rounded-lg bg-slate-100">
            <p className="mb-3 text-lg font-semibold">Pedido</p>
            <Separator />
            <div className="flex justify-between gap-5 my-4">
              <p>Total a pagar</p>
              <p>{formatPrice(totalPrice)}</p>
            </div>
            <div className="flex items-center justify-center w-full mt-3">
              <Button className="w-full" onClick={buyWompi}>
                Comprar con Nequi / Tarjeta
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}