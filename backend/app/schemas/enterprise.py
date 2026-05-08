from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional


class EnterpriseBase(BaseModel):
    name: str = Field(..., description="企业名称")
    code: Optional[str] = Field(None, description="企业代码")
    region_id: Optional[int] = Field(None, description="所属区域ID")
    registered_capital: Optional[float] = Field(None, description="注册资本")
    employee_count: Optional[int] = Field(None, description="员工数量")
    establishment_date: Optional[datetime] = Field(None, description="成立日期")
    business_scope: Optional[str] = Field(None, description="经营范围")
    market_share: Optional[float] = Field(None, description="市场份额")
    intelligence_level: Optional[float] = Field(None, description="智能化程度")
    construction_quality: Optional[float] = Field(None, description="建筑质量")
    development_speed: Optional[float] = Field(None, description="开发速度")
    land_reserve: Optional[float] = Field(None, description="土地储备")
    customer_satisfaction: Optional[float] = Field(None, description="客户满意度")


class EnterpriseCreate(EnterpriseBase):
    pass


class EnterpriseUpdate(BaseModel):
    name: Optional[str] = None
    code: Optional[str] = None
    region_id: Optional[int] = None
    registered_capital: Optional[float] = None
    employee_count: Optional[int] = None
    establishment_date: Optional[datetime] = None
    business_scope: Optional[str] = None
    market_share: Optional[float] = None
    intelligence_level: Optional[float] = None
    construction_quality: Optional[float] = None
    development_speed: Optional[float] = None
    land_reserve: Optional[float] = None
    customer_satisfaction: Optional[float] = None


class Enterprise(EnterpriseBase):
    id: int
    risk_level_b1: Optional[float] = None
    risk_level_b2: Optional[float] = None
    risk_level_b3: Optional[float] = None
    overall_risk_level: Optional[int] = None
    risk_control_strategy: Optional[str] = None
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class RiskAssessmentRequest(BaseModel):
    enterprise_id: int
    b1_scores: dict[str, float] = Field(..., description="外部因素各指标得分")
    b2_scores: dict[str, float] = Field(..., description="内部因素各指标得分")
    b3_scores: dict[str, float] = Field(..., description="其他因素各指标得分")


class RiskAssessmentResponse(BaseModel):
    enterprise_id: int
    enterprise_name: str
    b1_score: float
    b2_score: float
    b3_score: float
    overall_risk_level: int  # 1=severe, 2=moderate, 3=general
    risk_control_strategies: list[str]
