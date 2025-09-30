import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import CartDrawer from "./CartDrawer";
import AccountModal from "./AccountModal";

export default function Header(){
  const [q, setQ] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const navigate = useNavigate();

  function doSearch(e){ e.preventDefault(); navigate(`/kategori/kadin?q=${encodeURIComponent(q)}`); }

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
      <div className="w-full text-white text-center text-xs py-2" style={{ backgroundColor: '#0a0a0a' }}>
        2000₺+ alışverişlerde Ücretsiz Kargo • 14 gün içinde kolay iade
      </div>
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        <div className="text-2xl font-semibold">LüksModa</div>

        <nav className="hidden md:flex items-center gap-4 text-sm">
          <Link className="hover:underline" to="/">Ana Sayfa</Link>
          <Link className="hover:underline" to="/kategori/kadin">Kadın</Link>
          <Link className="hover:underline" to="/kategori/erkek">Erkek</Link>
          <Link className="hover:underline" to="/kategori/cocuk">Çocuk</Link>
          <Link className="hover:underline" to="/kategori/indirim">İndirim</Link>
        </nav>

        <form onSubmit={doSearch} className="flex-1 max-w-xl relative">
          <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Arama: kaban, elbise, gömlek…" className="w-full border rounded-2xl pl-4 pr-16 py-2.5" />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-1.5 text-sm rounded-xl text-white" style={{ backgroundColor:'#0a0a0a' }}>Ara</button>
        </form>

        <button onClick={()=>setAccountOpen(true)} className="px-3 py-1.5 rounded-xl border text-sm">Hesabım</button>
        <button onClick={()=>setCartOpen(true)} className="px-3 py-1.5 rounded-xl border text-sm">Sepet</button>
      </div>

      {cartOpen && <CartDrawer onClose={()=>setCartOpen(false)} />}
      {accountOpen && <AccountModal onClose={()=>setAccountOpen(false)} />}
    </header>
  );
}
