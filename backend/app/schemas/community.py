from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional


class CommunityBase(BaseModel):
    name: str = Field(..., description="小区名称")
    region_id: int = Field(..., description="所属区域ID")
    address: Optional[str] = Field(None, description="地址")
    developer: Optional[str] = Field(None, description="开发商")
    build_year: Optional[int] = Field(None, description="建造年份")
    building_count: Optional[int] = Field(None, description="楼栋数")
    house_count: Optional[int] = Field(None, description="房屋总数")
    area_min: Optional[float] = Field(None, description="最小面积")
    area_max: Optional[float] = Field(None, description="最大面积")
    price_avg: Optional[float] = Field(None, description="平均价格")
    potential_score: Optional[float] = Field(None, description="潜力指数")
    longitude: Optional[float] = Field(None, description="经度")
    latitude: Optional[float] = Field(None, description="纬度")
    facilities: Optional[str] = Field(None, description="配套设施 JSON")
    transport_score: Optional[float] = Field(None, description="交通评分")
    education_score: Optional[float] = Field(None, description="教育评分")
    medical_score: Optional[float] = Field(None, description="医疗评分")
    commercial_score: Optional[float] = Field(None, description="商业评分")


class CommunityCreate(CommunityBase):
    pass


class CommunityUpdate(BaseModel):
    name: Optional[str] = None
    region_id: Optional[int] = None
    address: Optional[str] = None
    developer: Optional[str] = None
    build_year: Optional[int] = None
    building_count: Optional[int] = None
    house_count: Optional[int] = None
    area_min: Optional[float] = None
    area_max: Optional[float] = None
    price_avg: Optional[float] = None
    potential_score: Optional[float] = None
    longitude: Optional[float] = None
    latitude: Optional[float] = None
    facilities: Optional[str] = None
    transport_score: Optional[float] = None
    education_score: Optional[float] = None
    medical_score: Optional[float] = None
    commercial_score: Optional[float] = None


class Community(CommunityBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class CommunityPotentialResponse(BaseModel):
    community_id: int
    community_name: str
    potential_score: float
    location_score: float
    developer_score: float
    quality_score: float
    supply_demand_score: float
    population_score: float
    policy_score: float
