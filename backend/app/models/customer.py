from sqlalchemy import Column, Integer, String, Float, DateTime, Enum
from sqlalchemy.sql import func
from app.core.database import Base
import enum


class PurchaseNeedType(str, enum.Enum):
    刚需 = "刚需"
    改善性 = "改善性"
    学区 = "学区"
    享受型 = "享受型"
    投资型 = "投资型"
    养老型 = "养老型"


class Customer(Base):
    __tablename__ = "customers"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100))
    age = Column(Integer)
    gender = Column(String(10))
    phone = Column(String(20))
    region_id = Column(Integer)
    occupation = Column(String(100))
    income_level = Column(String(50))
    purchase_need_type = Column(Enum(PurchaseNeedType))
    focus_points = Column(String(500))  # JSON array
    budget_min = Column(Float)
    budget_max = Column(Float)
    preferred_area_min = Column(Float)
    preferred_area_max = Column(Float)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
