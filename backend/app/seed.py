from sqlalchemy.orm import Session
from .models import Product

DEFAULTS = [
  {"title":"Kruvaze Kaban","price":3299,"compare_at":3999,"color":"Siyah","category":"Kadın","image":"https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1600&auto=format&fit=crop"},
  {"title":"Yün Kazak","price":1499,"compare_at":0,"color":"Bej","category":"Kadın","image":"https://images.unsplash.com/photo-1529336953121-a0ce923b47a9?q=80&w=1600&auto=format&fit=crop"},
  {"title":"Oversize Gömlek","price":999,"compare_at":1199,"color":"Mavi","category":"Erkek","image":"https://images.unsplash.com/photo-1503342217505-b0a15cf70489?q=80&w=1600&auto=format&fit=crop"},
  {"title":"Keten Pantolon","price":1299,"compare_at":0,"color":"Taş","category":"Erkek","image":"https://images.unsplash.com/photo-1548883354-7622d03aca23?q=80&w=1600&auto=format&fit=crop"},
  {"title":"Mini Elbise","price":1899,"compare_at":2299,"color":"Kırmızı","category":"Kadın","image":"https://images.unsplash.com/photo-1515378960530-7c0da6231fb1?q=80&w=1600&auto=format&fit=crop"},
  {"title":"Basic Tişört","price":249,"compare_at":0,"color":"Beyaz","category":"Çocuk","image":"https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1600&auto=format&fit=crop"},
  {"title":"Kapüşonlu Sweat","price":799,"compare_at":899,"color":"Gri","category":"Erkek","image":"https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=1600&auto=format&fit=crop"},
  {"title":"Saten Gömlek","price":1099,"compare_at":0,"color":"Yeşil","category":"Kadın","image":"https://images.unsplash.com/photo-1503342394122-43f27c6127e8?q=80&w=1600&auto=format&fit=crop"}
]

def seed(db: Session):
    if db.query(Product).count() == 0:
        for p in DEFAULTS:
            db.add(Product(**p))
        db.commit()
