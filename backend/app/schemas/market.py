from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional


class PricePredictionRequest(BaseModel):
    region_id: int
    property_type: str = Field(..., description="new/secondhand")
    prediction_months: int = Field(12, description="预测月数")


class PricePredictionResponse(BaseModel):
    region_id: int
    region_name: str
    property_type: str
    historical_prices: list[float]
    predicted_prices: list[float]
    dates: list[str]
    model_accuracy: Optional[float] = None


class MarketIndicatorResponse(BaseModel):
    region_id: int
    region_name: str
    record_date: datetime
    supply_demand_ratio: float
    transaction_count: int
    transaction_avg_price: float
    price_change_rate: float
    risk_index_k: float
    warning_level: str
    warning_color: str


class SupplyDemandAnalysisResponse(BaseModel):
    region_id: int
    region_name: str
    start_date: datetime
    end_date: datetime
    supply_demand_ratios: list[dict]
    transaction_stats: list[dict]
    supply_stats: list[dict]


class HotAreaResponse(BaseModel):
    region_id: int
    region_name: str
    heat_score: float
    transaction_count: int
    price_change_rate: float
    supply_demand_ratio: float
    longitude: Optional[float] = None
    latitude: Optional[float] = None


class MacroRiskRequest(BaseModel):
    region_id: int
    q1: float = Field(..., description="房地产价格增长率/实际GDP增长率")
    q2: float = Field(..., description="房地产贷款增长率")
    q3: float = Field(..., description="居民债务收入比变化率")
    q4: float = Field(..., description="住房抵押贷款余额/GDP变化率")


class MacroRiskResponse(BaseModel):
    region_id: int
    k_index: float
    warning_level: str
    warning_signal: str
    warning_color: str
    suggested_policies: list[str]
