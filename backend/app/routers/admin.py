from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..db import get_db
from ..models import Product
from ..schemas import ProductCreate, ProductOut

router = APIRouter(prefix="/admin", tags=["admin"])

@router.post("/products", response_model=ProductOut)
def create_product(p: ProductCreate, db: Session = Depends(get_db)):
    obj = Product(
        title=p.title, price=p.price, compare_at=p.compare_at,
        color=p.color, category=p.category, image=p.image
    )
    db.add(obj); db.commit(); db.refresh(obj)
    return obj

@router.delete("/products/{pid}")
def delete_product(pid: int, db: Session = Depends(get_db)):
    obj = db.query(Product).get(pid)
    if not obj:
        raise HTTPException(404, "Not found")
    db.delete(obj); db.commit()
    return {"ok": True}
