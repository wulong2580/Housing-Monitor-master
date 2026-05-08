from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey
from sqlalchemy.sql import func
from app.core.database import Base


class Transaction(Base):
    __tablename__ = "transactions"

    id = Column(Integer, primary_key=True, index=True)
    community_id = Column(Integer, ForeignKey("communities.id"))
    property_id = Column(Integer, ForeignKey("properties.id"))
    customer_id = Column(Integer, ForeignKey("customers.id"), nullable=True)
    transaction_date = Column(DateTime(timezone=True), server_default=func.now())
    price = Column(Float, nullable=False)
    area = Column(Float)
    total_price = Column(Float)
    unit_price = Column(Float)
    transaction_type = Column(String(50))  # new, secondhand
    created_at = Column(DateTime(timezone=True), server_default=func.now())
