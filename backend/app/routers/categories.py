from fastapi import APIRouter
router = APIRouter(prefix="/categories", tags=["categories"])

CATS = ["Kadın", "Erkek", "Çocuk", "İndirim"]

@router.get("/")
def all_categories():
  return CATS
