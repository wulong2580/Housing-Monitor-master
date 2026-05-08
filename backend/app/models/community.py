from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Text
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from app.core.database import Base


class Community(Base):
    __tablename__ = "communities"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(200), nullable=False, index=True)
    region_id = Column(Integer, ForeignKey("regions.id"))
    address = Column(String(500))
    developer = Column(String(200))
    build_year = Column(Integer)
    building_count = Column(Integer)
    house_count = Column(Integer)
    area_min = Column(Float)
    area_max = Column(Float)
    price_avg = Column(Float)
    potential_score = Column(Float)  # 潜力指数
    longitude = Column(Float)
    latitude = Column(Float)
    facilities = Column(Text)  # JSON string
    transport_score = Column(Float)
    education_score = Column(Float)
    medical_score = Column(Float)
    commercial_score = Column(Float)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    region = relationship("Region", backref="communities")
