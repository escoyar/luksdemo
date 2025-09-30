
# LüksModa – Full-Stack Demo (Monorepo)

Bu repo; **frontend** (React + Vite + Tailwind) ve **backend** (FastAPI + SQLite) ile (opsiyonel) **Java** öneri servisini içerir.
Yerel geliştirme için Docker Compose veya manuel kurulum; canlıya almak için Render (backend) + Vercel (frontend) örnekleri mevcuttur.

## 0) GitHub'a yükleme (tek repo)
```bash
# 1) Yeni repo oluştur (GitHub UI üzerinden "luksmoda" gibi bir adla)
# 2) Yerelde bu klasörde çalış:
cd luxs-demo

# 3) Git'i başlat ve ilk commit'i yap
git init
git add .
git commit -m "LüksModa full-stack demo initial commit"

# 4) Uzak repo'yu ekleyip push et
git branch -M main
git remote add origin https://github.com/<kullanici-adiniz>/<repo-adi>.git
git push -u origin main
```
> Not: Bu repo **monorepo**’dur; hem `frontend/` hem `backend/` klasörleri aynı repoda durur.

## 1) Lokal geliştirme
### Docker Compose (önerilir)
```bash
docker compose up
# Frontend: http://localhost:5173
# Backend : http://localhost:8000/docs
```
### Manuel
**Backend**
```bash
cd backend
python -m venv .venv && source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```
**Frontend (ayrı terminal)**
```bash
cd frontend
npm i
npm run dev
```

## 2) Canlıya Alma (önerilen yol)
### Backend: Render.com
1. Render > New > **Web Service** > **Connect to GitHub** > bu repo’yu seç.
2. **Root Directory**: `backend`
3. **Build Command**: `pip install -r requirements.txt`
4. **Start Command**: `uvicorn app.main:app --host 0.0.0.0 --port 10000`
5. Deploy et → sana `https://<app>.onrender.com` benzeri bir URL verecek.

> İstersen `render.yaml` blueprint ile de kurabilirsin (Root: repo kökü).

### Frontend: Vercel
1. Vercel > New Project > GitHub’dan bu repo.
2. **Root Directory**: `frontend`
3. **Build & Output**: Vercel otomatik algılar (`npm run build` / Vite).
4. **Environment Variables** bölümünde:
   - `VITE_API_BASE` = Render backend URL’in (örn. `https://<app>.onrender.com`)

Deploy sonrası Vercel sana bir site linki verir (örn. `https://luksmoda.vercel.app`).

> Gerekirse yerelde `.env` veya Vercel “Environment Variables” üzerinden `VITE_API_BASE` ayarla.

## 3) Alternatif: Tek sunucu/VM (Docker ile)
Bir VPS üzerinde repo’yu `git clone` et ve aşağıyı çalıştır:
```bash
docker compose up -d
```
Reverse proxy (Nginx/Caddy) ile
- `frontend` konteynerinin 5173 portunu (veya kendi build + static serving) bir domainden yayınla.
- `backend` 8000 portunu `api.domain.com` gibi bir subdomain’e yönlendir.

## 4) Klasör yapısı (özet)
```
luxs-demo/
├─ docker-compose.yml           # tek komutla çalıştırma
├─ render.yaml                  # Render blueprint (opsiyonel)
├─ backend/                     # FastAPI + SQLite
│  ├─ Procfile                  # Heroku/Render benzeri platformlar için
│  ├─ requirements.txt
│  ├─ Dockerfile
│  └─ app/...
└─ frontend/                    # React + Vite + Tailwind
   ├─ package.json
   ├─ vite.config.js
   └─ src/...
```

## 5) Yapılandırma
- **Frontend → Backend URL**: `VITE_API_BASE` (build sırasında gömülür). Vercel’de **Project Settings > Environment Variables** altında ayarla.
- **JWT_SECRET**: Backend için Render’da/VM’de environment variable olarak set edebilirsin; yoksa demo değeri kullanılır.

## 6) Bilinen sınırlamalar (demo)
- Ödeme akışı stub.
- Üyelik login demo JWT üretir (her e-posta/şifre kabul).
- Java öneri servisi mock; `docker-compose.yml` içinden servis kaldırılabilir.

Mutlu yayınlar! 🚀
