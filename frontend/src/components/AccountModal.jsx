import React, { useState } from "react";
import { login } from "../api";
import { useStore } from "../store";

export default function AccountModal({ onClose }){
  const [tab, setTab] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { setToken } = useStore();

  async function doLogin(e){
    e.preventDefault();
    const res = await login(email, password);
    if (res.access_token) {
      localStorage.setItem("jwt", res.access_token);
      setToken(res.access_token);
      onClose();
    } else alert("Giriş başarısız");
  }

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/40" onClick={onClose}/>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(520px,92vw)] bg-white rounded-2xl shadow-2xl border">
        <div className="p-4 border-b flex items-center justify-between">
          <div className="font-semibold">Hesabım</div>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-neutral-100">Kapat</button>
        </div>
        <div className="p-4">
          <div className="mb-3 inline-flex rounded-xl border overflow-hidden">
            <button onClick={()=>setTab('login')} className={`px-4 py-2 text-sm ${tab==='login'?'bg-neutral-100':''}`}>Giriş Yap</button>
            <button onClick={()=>setTab('register')} className={`px-4 py-2 text-sm ${tab==='register'?'bg-neutral-100':''}`}>Hesap Oluştur</button>
          </div>
          {tab==='login' ? (
            <form onSubmit={doLogin} className="space-y-3">
              <input type="email" required placeholder="E-posta" value={email} onChange={e=>setEmail(e.target.value)} className="w-full border rounded-xl px-3 py-2"/>
              <input type="password" required placeholder="Şifre" value={password} onChange={e=>setPassword(e.target.value)} className="w-full border rounded-xl px-3 py-2"/>
              <button className="w-full px-4 py-2 rounded-xl text-white" style={{backgroundColor:'#0a0a0a'}}>Giriş Yap</button>
            </form>
          ) : (
            <div className="text-sm opacity-70">
              Demo: Kayıt akışı backend’e bağlı değildir. Giriş için herhangi bir e-posta/şifre kabul edilir ve size demo JWT verilir.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
