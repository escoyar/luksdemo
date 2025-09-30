from sqlalchemy import Column, Integer, String, Float, Boolean
from .db import Base

class Product(Base):
    __tablename__ = "products"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    price = Column(Float, default=0)
    compare_at = Column(Float, default=0)
    color = Column(String, default="Renk")
    category = Column(String, index=True)
    image = Column(String, default="")
    is_active = Column(Boolean, default=True)
