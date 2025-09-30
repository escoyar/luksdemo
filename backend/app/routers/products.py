from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from ..db import get_db
from ..models import Product
from ..schemas import ProductOut

router = APIRouter(prefix="/products", tags=["products"])

@router.get("/", response_model=List[ProductOut])
def list_products(
    db: Session = Depends(get_db),
    category: Optional[str] = None,
    q: Optional[str] = None,
    price_max: Optional[float] = None,
    sort: Optional[str] = Query(None, description="onerilen|yeni|fiyatArtan|fiyatAzalan"),
):
    qset = db.query(Product).filter(Product.is_active == True)
    if category:
        if category.lower() == "indirim":
            qset = qset.filter(Product.compare_at > Product.price)
        else:
            qset = qset.filter(Product.category == category)
    if q:
        like = f"%{q}%"
        qset = qset.filter((Product.title.like(like)) | (Product.color.like(like)))
    if price_max is not None:
        qset = qset.filter(Product.price <= price_max)

    items = qset.all()
    if sort == "fiyatArtan":
        items.sort(key=lambda x: x.price)
    elif sort == "fiyatAzalan":
        items.sort(key=lambda x: -x.price)
    elif sort == "yeni":
        items.sort(key=lambda x: -x.id)
    else:
        items.sort(key=lambda x: int(x.compare_at > x.price), reverse=True)
    return items
