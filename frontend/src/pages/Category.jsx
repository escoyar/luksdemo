import React, { useEffect, useMemo, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { fetchProducts } from "../api";
import ProductCard from "../components/ProductCard";

export default function Category(){
  const { slug } = useParams(); // kadin|erkek|cocuk|indirim
  const [sp] = useSearchParams();
  const [items, setItems] = useState([]);
  const [priceMax, setPriceMax] = useState(4000);
  const [sort, setSort] = useState("onerilen");
  const q = sp.get("q") || "";

  const categoryName = useMemo(()=>({ kadin: "Kadın", erkek: "Erkek", cocuk: "Çocuk", indirim: "İndirim" }[slug] || ""), [slug]);

  useEffect(()=>{ (async ()=>{ const r = await fetchProducts({ category: categoryName, q, priceMax, sort }); setItems(r); })(); }, [categoryName, q, priceMax, sort]);

  return (
    <section className="grid md:grid-cols-12 gap-6">
      <aside className="md:col-span-3">
        <div className="p-4 rounded-2xl border bg-white shadow-sm">
          <div className="mb-3 font-semibold">Filtreler</div>
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium">Maksimum Fiyat</label>
              <div className="flex items-center gap-3 mt-2">
                <input type="range" min={100} max={4000} step={50} value={priceMax} onChange={(e)=>setPriceMax(parseInt(e.target.value))} className="w-full"/>
                <span className="text-sm w-16 text-right">
                  {new Intl.NumberFormat("tr-TR",{style:"currency",currency:"TRY",maximumFractionDigits:0}).format(priceMax)}
                </span>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Sıralama</label>
              <select value={sort} onChange={(e)=>setSort(e.target.value)} className="mt-2 w-full border rounded-xl px-3 py-2">
                <option value="onerilen">Önerilen</option>
                <option value="yeni">En Yeni</option>
                <option value="fiyatArtan">Fiyat (Artan)</option>
                <option value="fiyatAzalan">Fiyat (Azalan)</option>
              </select>
            </div>
          </div>
        </div>
      </aside>
      <section className="md:col-span-9">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">{categoryName || "Tümü"}</h2>
          <div className="text-sm opacity-70">{items.length} ürün</div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map(p => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>
    </section>
  );
}
