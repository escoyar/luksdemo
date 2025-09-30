import React from "react";
import { useStore } from "../store";
export default function ProductCard({ p }){
  const { cart, setCart } = useStore();
  const discounted = p.compare_at && p.compare_at > p.price;
  function add(){
    const ex = cart.find(i => i.id === p.id);
    if (ex) setCart(cart.map(i => i.id === p.id ? { ...i, qty: i.qty + 1 } : i));
    else setCart([...cart, { ...p, qty: 1 }]);
  }
  function TL(v){ return new Intl.NumberFormat("tr-TR",{style:"currency",currency:"TRY",maximumFractionDigits:0}).format(v); }
  return (
    <div className="group rounded-2xl overflow-hidden bg-white border shadow-sm flex flex-col">
      <div className="relative">
        <img src={p.image} alt={p.title} className="h-64 w-full object-cover"/>
        {discounted && <span className="absolute top-2 left-2 text-xs px-2 py-1 rounded-full text-white" style={{backgroundColor:'#dc2626'}}>İNDİRİM</span>}
      </div>
      <div className="p-3 flex-1 flex flex-col">
        <div className="text-sm opacity-70">{p.category} • {p.color}</div>
        <div className="font-medium">{p.title}</div>
        <div className="mt-1 flex items-baseline gap-2">
          <div className="text-lg font-semibold">{TL(p.price)}</div>
          {discounted && <div className="text-sm line-through opacity-50">{TL(p.compare_at)}</div>}
        </div>
        <div className="mt-auto pt-3">
          <button onClick={add} className="w-full rounded-xl text-white py-2" style={{backgroundColor:'#0a0a0a'}}>Sepete Ekle</button>
        </div>
      </div>
    </div>
  );
}
