const API_URL = "https://dummyjson.com/products?limit=100";

export async function getProducts() {
  const response = await fetch(API_URL);
  if (!response.ok)
    throw new Error(`Could not load products (${response.status}).`);
  const data = await response.json();
  return data.products ?? [];
}
