import React from "react";
import { useStore } from "../store";
function TL(v){ return new Intl.NumberFormat("tr-TR",{style:"currency",currency:"TRY",maximumFractionDigits:0}).format(v); }
export default function CartDrawer({ onClose }){
  const { cart, setCart, coupon, setCoupon, subtotal, discount, shipping, total } = useStore();
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col">
        <div className="p-4 border-b flex items-center justify-between">
          <div className="font-semibold">Sepetiniz</div>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-neutral-100">Kapat</button>
        </div>
        <div className="flex-1 overflow-auto p-4 space-y-3">
          {cart.length===0 && <div className="text-sm opacity-70">Sepetiniz boş.</div>}
          {cart.map(item => (
            <div key={item.id} className="flex gap-3 p-3 border rounded-xl">
              <img src={item.image} className="w-20 h-24 object-cover rounded-lg"/>
              <div className="flex-1">
                <div className="font-medium">{item.title}</div>
                <div className="text-sm opacity-70">{item.color}</div>
                <div className="mt-1 font-semibold">{TL(item.price)}</div>
                <div className="mt-2 flex items-center gap-2">
                  <button onClick={()=>setCart(c=>c.map(i=>i.id===item.id?{...i, qty: Math.max(1,i.qty-1)}:i))} className="p-1 rounded-lg border">-</button>
                  <span className="text-sm w-6 text-center">{item.qty}</span>
                  <button onClick={()=>setCart(c=>c.map(i=>i.id===item.id?{...i, qty: i.qty+1}:i))} className="p-1 rounded-lg border">+</button>
                  <button onClick={()=>setCart(c=>c.filter(i=>i.id!==item.id))} className="ml-auto p-1 rounded-lg border">Sil</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="p-4 border-t space-y-3">
          <div className="flex gap-2">
            <input value={coupon} onChange={(e)=>setCoupon(e.target.value)} placeholder="Kupon kodu" className="flex-1 border rounded-xl px-3 py-2"/>
            <button className="px-3 py-2 rounded-xl border">Uygula</button>
          </div>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between"><span>Ara Toplam</span><span>{TL(subtotal)}</span></div>
            <div className="flex justify-between"><span>İndirim</span><span>-{TL(discount)}</span></div>
            <div className="flex justify-between"><span>Kargo</span><span>{shipping===0?"Ücretsiz":TL(shipping)}</span></div>
            <div className="flex justify-between font-semibold text-base pt-2 border-t"><span>Genel Toplam</span><span>{TL(total)}</span></div>
          </div>
          <button className="w-full py-3 rounded-2xl text-white" style={{backgroundColor:'#0a0a0a'}}>Güvenli Ödeme</button>
          <div className="text-[11px] opacity-60">* LUX10 kuponu ile %10 indirim (örnek).</div>
        </div>
      </div>
    </div>
  );
}
