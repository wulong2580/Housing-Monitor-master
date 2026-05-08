from sqlalchemy import Column, Integer, String, Float, DateTime, Text
from sqlalchemy.sql import func
from app.core.database import Base


class Enterprise(Base):
    __tablename__ = "enterprises"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(200), nullable=False, index=True)
    code = Column(String(50), unique=True)
    region_id = Column(Integer)
    registered_capital = Column(Float)
    employee_count = Column(Integer)
    establishment_date = Column(DateTime)
    business_scope = Column(Text)
    risk_level_b1 = Column(Float)  # External factors
    risk_level_b2 = Column(Float)  # Internal factors
    risk_level_b3 = Column(Float)  # Other factors
    overall_risk_level = Column(Integer)  # 1=severe, 2=moderate, 3=general
    risk_control_strategy = Column(Text)  # JSON string
    market_share = Column(Float)
    intelligence_level = Column(Float)
    construction_quality = Column(Float)
    development_speed = Column(Float)
    land_reserve = Column(Float)
    customer_satisfaction = Column(Float)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
