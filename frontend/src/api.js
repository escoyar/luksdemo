const BASE = (window.__VITE_API_BASE) || "http://localhost:8000";
export async function fetchCategories(){ const r = await fetch(`${BASE}/categories/`); return r.json(); }
export async function fetchProducts({ category, q, priceMax, sort } = {}){
  const u = new URL(`${BASE}/products/`);
  if (category) u.searchParams.set("category", category);
  if (q) u.searchParams.set("q", q);
  if (priceMax) u.searchParams.set("price_max", priceMax);
  if (sort) u.searchParams.set("sort", sort);
  const r = await fetch(u);
  return r.json();
}
export async function login(email, password){
  const r = await fetch(`${BASE}/auth/login`, { method: "POST", headers: { "Content-Type":"application/json" }, body: JSON.stringify({ email, password }) });
  return r.json();
}
