from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional


class RegionBase(BaseModel):
    name: str = Field(..., description="区域名称")
    code: Optional[str] = Field(None, description="区域代码")
    level: Optional[str] = Field(None, description="级别: city/district/area")
    parent_id: Optional[int] = Field(None, description="父级ID")
    longitude: Optional[float] = Field(None, description="经度")
    latitude: Optional[float] = Field(None, description="纬度")
    population: Optional[int] = Field(None, description="人口数量")
    gdp: Optional[float] = Field(None, description="GDP")


class RegionCreate(RegionBase):
    pass


class RegionUpdate(BaseModel):
    name: Optional[str] = None
    code: Optional[str] = None
    level: Optional[str] = None
    parent_id: Optional[int] = None
    longitude: Optional[float] = None
    latitude: Optional[float] = None
    population: Optional[int] = None
    gdp: Optional[float] = None


class Region(RegionBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True
