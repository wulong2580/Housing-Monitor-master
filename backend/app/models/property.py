from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Text
from sqlalchemy.sql import func
from app.core.database import Base


class Property(Base):
    __tablename__ = "properties"

    id = Column(Integer, primary_key=True, index=True)
    community_id = Column(Integer, ForeignKey("communities.id"))
    building_no = Column(String(50))
    unit_no = Column(String(50))
    room_no = Column(String(50))
    area = Column(Float)
    rooms = Column(Integer)  # bedrooms
    halls = Column(Integer)  # living rooms
    bathrooms = Column(Integer)
    floor = Column(Integer)
    total_floors = Column(Integer)
    orientation = Column(String(20))
    decoration = Column(String(50))  # rough, simple, luxury
    price = Column(Float)
    unit_price = Column(Float)
    status = Column(String(20))  # available, sold, reserved
    listing_date = Column(DateTime(timezone=True), server_default=func.now())
    description = Column(Text)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
