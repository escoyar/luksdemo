from pydantic import BaseModel

class ProductBase(BaseModel):
    title: str
    price: float
    compare_at: float = 0
    color: str
    category: str
    image: str

class ProductCreate(ProductBase):
    pass

class ProductOut(ProductBase):
    id: int
    class Config:
        from_attributes = True

class AuthUser(BaseModel):
    email: str
    password: str

class TokenOut(BaseModel):
    access_token: str
    token_type: str = "bearer"
