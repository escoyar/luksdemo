import React, { useEffect, useState } from "react";
import { fetchProducts } from "../api";
import ProductCard from "../components/ProductCard";

export default function Home(){
  const [items, setItems] = useState([]);
  useEffect(()=>{ (async ()=>{ const r = await fetchProducts({ sort: "onerilen" }); setItems(r); })(); }, []);
  return (
    <section>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="md:col-span-2 h-64 rounded-2xl overflow-hidden shadow relative bg-[url('https://images.unsplash.com/photo-1520975867597-0f4a5b01b8f8?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center">
          <div className="absolute inset-0 bg-black/30"></div>
          <div className="absolute bottom-0 p-6 text-white">
            <h2 className="text-2xl md:text-3xl font-semibold">Yeni Sezon • Minimal Şıklık</h2>
            <p className="opacity-90">Günlük zarafet için seçili parçalar</p>
          </div>
        </div>
        <div className="h-64 rounded-2xl overflow-hidden shadow relative bg-[url('https://images.unsplash.com/photo-1520975867597-0f4a5b01b8f8?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="absolute bottom-0 p-4 text-white">Seçili Ürünlerde %30</div>
        </div>
      </div>
      <div className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Öne Çıkanlar</h2>
          <div className="text-sm opacity-70">{items.length} ürün</div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map(p => <ProductCard key={p.id} p={p} />)}
        </div>
      </div>
    </section>
  );
}
