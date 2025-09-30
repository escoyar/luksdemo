import React from "react";

export default function Footer(){
  return (
    <footer className="border-t bg-white">
      <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-4 gap-6 text-sm">
        <div>
          <div className="text-lg font-semibold mb-2">LüksModa</div>
          <p className="opacity-70">Zamansız parçalarla günlük şıklık.</p>
        </div>
        <div>
          <div className="font-medium mb-2">Yardım</div>
          <ul className="space-y-1 opacity-80">
            <li>SSS</li><li>İade & Değişim</li><li>Kargo</li><li>İletişim</li>
          </ul>
        </div>
        <div>
          <div className="font-medium mb-2">Hukuki</div>
          <ul className="space-y-1 opacity-80">
            <li>KVKK Aydınlatma</li><li>Çerez Politikası</li><li>Mesafeli Satış Sözleşmesi</li>
          </ul>
        </div>
        <div>
          <div className="font-medium mb-2">Bülten</div>
          <div className="flex gap-2">
            <input placeholder="E-posta adresiniz" className="flex-1 border rounded-xl px-3 py-2"/>
            <button className="px-4 py-2 rounded-xl text-white" style={{backgroundColor:'#0a0a0a'}}>Kaydol</button>
          </div>
        </div>
        <div className="md:col-span-4 mt-6">
          <a href="#" className="inline-flex items-center px-3 py-2 rounded-xl border hover:bg-neutral-50" aria-label="Instagram">
            <svg viewBox="0 0 24 24" width="16" height="16"><path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3H7zm5 3.5A5.5 5.5 0 1112 18.5 5.5 5.5 0 0112 7.5zm0 2A3.5 3.5 0 1015.5 13 3.5 3.5 0 0012 9.5zM18 6.25a1.25 1.25 0 11-1.25 1.25A1.25 1.25 0 0118 6.25z" fill="currentColor"/></svg>
          </a>
        </div>
      </div>
      <div className="text-xs text-center opacity-60 py-4">© {new Date().getFullYear()} LüksModa</div>
    </footer>
  );
}
