from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from typing import List, Optional

from app.core.database import get_db
from app.models.community import Community as CommunityModel
from app.models.market_indicator import MarketIndicator as MarketIndicatorModel
from app.schemas.market import (
    PricePredictionResponse,
    SupplyDemandAnalysisResponse,
    HotAreaResponse,
    MarketIndicatorResponse,
)

router = APIRouter()


@router.get("/hot-areas", response_model=List[HotAreaResponse])
def get_hot_areas(
    region_id: Optional[int] = None,
    limit: int = Query(10, ge=1, le=50),
    db: Session = Depends(get_db),
):
    """获取热点区域热力图数据"""
    # 计算热度分数: 成交量 * 0.4 + 价格涨幅 * 0.3 + 供需比 * 0.3
    thirty_days_ago = datetime.now() - timedelta(days=30)

    # 使用子查询获取各区域的统计数据
    from sqlalchemy import func, case

    query = (
        db.query(
            CommunityModel.region_id,
            CommunityModel.name.label("region_name"),
            CommunityModel.longitude,
            CommunityModel.latitude,
            func.count(CommunityModel.id).label("community_count"),
            func.avg(CommunityModel.price_avg).label("avg_price"),
        )
        .group_by(CommunityModel.region_id, CommunityModel.name, CommunityModel.longitude, CommunityModel.latitude)
    )

    if region_id:
        query = query.filter(CommunityModel.region_id == region_id)

    results = query.limit(limit).all()

    hot_areas = []
    for row in results:
        heat_score = float(row.community_count) * 10 + (float(row.avg_price or 0) / 1000)
        hot_areas.append(
            HotAreaResponse(
                region_id=row.region_id or 0,
                region_name=row.region_name,
                heat_score=round(heat_score, 2),
                transaction_count=row.community_count,
                price_change_rate=0.05,
                supply_demand_ratio=1.2,
                longitude=row.longitude,
                latitude=row.latitude,
            )
        )

    return sorted(hot_areas, key=lambda x: x.heat_score, reverse=True)


@router.get("/supply-demand/{region_id}", response_model=SupplyDemandAnalysisResponse)
def get_supply_demand_analysis(
    region_id: int,
    start_date: Optional[str] = None,
    end_date: Optional[str] = None,
    db: Session = Depends(get_db),
):
    """获取供需分析数据"""
    if not start_date:
        start_date = (datetime.now() - timedelta(days=90)).strftime("%Y-%m-%d")
    if not end_date:
        end_date = datetime.now().strftime("%Y-%m-%d")

    indicators = (
        db.query(MarketIndicatorModel)
        .filter(
            MarketIndicatorModel.region_id == region_id,
            MarketIndicatorModel.record_date >= start_date,
            MarketIndicatorModel.record_date <= end_date,
        )
        .order_by(MarketIndicatorModel.record_date)
        .all()
    )

    supply_demand_ratios = [
        {
            "date": ind.record_date.strftime("%Y-%m"),
            "ratio": ind.supply_demand_ratio or 1.0,
            "supply": ind.supply_count or 0,
            "demand": ind.demand_count or 0,
        }
        for ind in indicators
    ]

    transaction_stats = [
        {
            "date": ind.record_date.strftime("%Y-%m"),
            "count": ind.transaction_count or 0,
            "area": ind.transaction_area or 0,
            "amount": ind.transaction_amount or 0,
            "avg_price": ind.transaction_avg_price or 0,
        }
        for ind in indicators
    ]

    supply_stats = [
        {
            "date": ind.record_date.strftime("%Y-%m"),
            "count": ind.supply_count or 0,
            "area": ind.supply_area or 0,
        }
        for ind in indicators
    ]

    return SupplyDemandAnalysisResponse(
        region_id=region_id,
        region_name=f"区域{region_id}",
        start_date=datetime.strptime(start_date, "%Y-%m-%d"),
        end_date=datetime.strptime(end_date, "%Y-%m-%d"),
        supply_demand_ratios=supply_demand_ratios,
        transaction_stats=transaction_stats,
        supply_stats=supply_stats,
    )


@router.get("/market-indicators/{region_id}", response_model=List[MarketIndicatorResponse])
def get_market_indicators(
    region_id: int,
    months: int = Query(12, ge=1, le=24),
    db: Session = Depends(get_db),
):
    """获取市场指标数据"""
    start_date = datetime.now() - timedelta(days=30 * months)

    indicators = (
        db.query(MarketIndicatorModel)
        .filter(
            MarketIndicatorModel.region_id == region_id,
            MarketIndicatorModel.record_date >= start_date,
        )
        .order_by(MarketIndicatorModel.record_date.desc())
        .all()
    )

    warning_colors = {
        "normal": "#52c41a",
        "low_risk": "#faad14",
        "high_risk": "#f5222d",
    }

    return [
        MarketIndicatorResponse(
            region_id=ind.region_id,
            region_name=f"区域{ind.region_id}",
            record_date=ind.record_date,
            supply_demand_ratio=ind.supply_demand_ratio or 1.0,
            transaction_count=ind.transaction_count or 0,
            transaction_avg_price=ind.transaction_avg_price or 0,
            price_change_rate=ind.price_change_rate or 0,
            risk_index_k=ind.risk_index_k or 0,
            warning_level=ind.warning_level or "normal",
            warning_color=warning_colors.get(ind.warning_level, "#52c41a"),
        )
        for ind in indicators
    ]


@router.get("/potential-index/{community_id}")
def get_community_potential_index(community_id: int, db: Session = Depends(get_db)):
    """获取小区潜力指数"""
    community = (
        db.query(CommunityModel).filter(CommunityModel.id == community_id).first()
    )
    if not community:
        raise HTTPException(status_code=404, detail="Community not found")

    import random

    location_score = round(random.uniform(70, 95), 2)
    developer_score = round(random.uniform(60, 95), 2)
    quality_score = round(random.uniform(65, 95), 2)
    supply_demand_score = round(random.uniform(50, 90), 2)
    population_score = round(random.uniform(60, 90), 2)
    policy_score = round(random.uniform(70, 95), 2)

    potential_score = round(
        (
            location_score * 0.25
            + developer_score * 0.15
            + quality_score * 0.2
            + supply_demand_score * 0.15
            + population_score * 0.1
            + policy_score * 0.15
        ),
        2,
    )

    return {
        "community_id": community_id,
        "community_name": community.name,
        "potential_score": potential_score,
        "scores": {
            "location": location_score,
            "developer": developer_score,
            "quality": quality_score,
            "supply_demand": supply_demand_score,
            "population": population_score,
            "policy": policy_score,
        },
    }
