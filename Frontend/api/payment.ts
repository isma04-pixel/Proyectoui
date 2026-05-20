import CryptoJS from "crypto-js";

export function generateWompiSignature(
  reference: string,
  amountInCents: number,
  currency: string,
  integrityKey: string
) {
  const chain = `${reference}${amountInCents}${currency}${integrityKey}`;
  return CryptoJS.SHA256(chain).toString();
}

export function createWompiPayment(items: any[]) {
  const reference = `order-${Date.now()}`;
  const totalPrice = items.reduce((total, product) => total + product.price, 0);
  const amountInCents = totalPrice * 100;
  const currency = "COP";
  const integrityKey = process.env.NEXT_PUBLIC_WOMPI_INTEGRITY_KEY || "";
  const publicKey = process.env.NEXT_PUBLIC_WOMPI_PUBLIC_KEY || "";

  const signature = generateWompiSignature(
    reference,
    amountInCents,
    currency,
    integrityKey
  );

  return {
    reference,
    amountInCents,
    currency,
    signature,
    publicKey,
    redirectUrl: `${process.env.NEXT_PUBLIC_APP_URL}/order-confirmation`,
  };
}