import { createContext, useContext, useMemo, useState } from "react";
const Ctx = createContext(null);
export function useStore(){ return useContext(Ctx); }
export function StoreProvider({ children }){
  const [cart, setCart] = useState([]);
  const [token, setToken] = useState(localStorage.getItem("jwt") || "");
  const [coupon, setCoupon] = useState("");
  const subtotal = cart.reduce((s, i) => s + (i.price||0) * (i.qty||0), 0);
  const discount = coupon.toUpperCase() === "LUX10" ? Math.round(subtotal * 0.10) : 0;
  const shipping = subtotal - discount >= 1500 || subtotal === 0 ? 0 : 49;
  const total = subtotal - discount + shipping;
  const value = useMemo(()=>({ cart, setCart, token, setToken, coupon, setCoupon, subtotal, discount, shipping, total }), [cart, token, coupon, subtotal, discount, shipping, total]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
