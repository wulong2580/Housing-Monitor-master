from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey
from sqlalchemy.sql import func
from app.core.database import Base


class MarketIndicator(Base):
    __tablename__ = "market_indicators"

    id = Column(Integer, primary_key=True, index=True)
    region_id = Column(Integer, ForeignKey("regions.id"))
    record_date = Column(DateTime(timezone=True), index=True)
    # 供需指标
    supply_area = Column(Float)
    supply_count = Column(Integer)
    demand_area = Column(Float)
    demand_count = Column(Integer)
    supply_demand_ratio = Column(Float)
    # 成交指标
    transaction_area = Column(Float)
    transaction_count = Column(Integer)
    transaction_amount = Column(Float)
    transaction_avg_price = Column(Float)
    # 价格指标
    price_new = Column(Float)
    price_secondhand = Column(Float)
    price_change_rate = Column(Float)
    # 金融指标
    loan_rate = Column(Float)
    loan_amount = Column(Float)
    # 土地指标
    land_supply_area = Column(Float)
    land_transaction_price = Column(Float)
    # 风险指数
    risk_index_k = Column(Float)
    warning_level = Column(String(20))  # normal, low_risk, high_risk
    created_at = Column(DateTime(timezone=True), server_default=func.now())
