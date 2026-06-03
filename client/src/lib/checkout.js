export async function createCheckoutSession() {
  const res = await fetch("http://localhost:3001/create-checkout-session", {
    method: "POST",
  });

  return await res.json();
}