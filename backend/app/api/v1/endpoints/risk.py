from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.core.database import get_db
from app.models.enterprise import Enterprise as EnterpriseModel
from app.schemas.enterprise import RiskAssessmentRequest, RiskAssessmentResponse
from app.schemas.market import MacroRiskRequest, MacroRiskResponse
from app.services.risk_assessment import (
    calculate_enterprise_risk,
    get_risk_control_strategies,
    calculate_macro_risk,
)

router = APIRouter()


@router.post("/enterprise", response_model=RiskAssessmentResponse)
def assess_enterprise_risk(
    request: RiskAssessmentRequest,
    db: Session = Depends(get_db),
):
    """企业经营风险评估 - 使用灰色聚类分析"""
    enterprise = (
        db.query(EnterpriseModel).filter(EnterpriseModel.id == request.enterprise_id).first()
    )
    if not enterprise:
        raise HTTPException(status_code=404, detail="Enterprise not found")

    # 计算B1, B2, B3指标得分
    b1_score = calculate_enterprise_risk(request.b1_scores)
    b2_score = calculate_enterprise_risk(request.b2_scores)
    b3_score = calculate_enterprise_risk(request.b3_scores)

    # 确定风险等级
    scores = [b1_score, b2_score, b3_score]
    avg_score = sum(scores) / 3

    if avg_score >= 2.5:
        overall_risk_level = 1  # 严重风险
    elif avg_score >= 1.5:
        overall_risk_level = 2  # 较大风险
    else:
        overall_risk_level = 3  # 一般风险

    # 获取风险控制策略
    risk_control_strategies = get_risk_control_strategies(
        b1_score, b2_score, b3_score
    )

    # 更新企业风险等级
    enterprise.risk_level_b1 = b1_score
    enterprise.risk_level_b2 = b2_score
    enterprise.risk_level_b3 = b3_score
    enterprise.overall_risk_level = overall_risk_level
    enterprise.risk_control_strategy = ",".join(risk_control_strategies)
    db.commit()

    return RiskAssessmentResponse(
        enterprise_id=enterprise.id,
        enterprise_name=enterprise.name,
        b1_score=round(b1_score, 2),
        b2_score=round(b2_score, 2),
        b3_score=round(b3_score, 2),
        overall_risk_level=overall_risk_level,
        risk_control_strategies=risk_control_strategies,
    )


@router.post("/macro", response_model=MacroRiskResponse)
def assess_macro_risk(request: MacroRiskRequest):
    """宏观风险评估 - K指数计算"""
    result = calculate_macro_risk(
        request.q1, request.q2, request.q3, request.q4
    )
    result["region_id"] = request.region_id
    return MacroRiskResponse(**result)


@router.get("/warning-summary/{region_id}")
def get_warning_summary(region_id: int, db: Session = Depends(get_db)):
    """获取预警汇总统计"""
    # 统计各预警级别的企业数量
    enterprises = db.query(EnterpriseModel).filter(
        EnterpriseModel.region_id == region_id
    ).all()

    summary = {
        "severe": 0,  # 等级1
        "moderate": 0,  # 等级2
        "general": 0,  # 等级3
    }

    for ent in enterprises:
        if ent.overall_risk_level == 1:
            summary["severe"] += 1
        elif ent.overall_risk_level == 2:
            summary["moderate"] += 1
        else:
            summary["general"] += 1

    return {
        "region_id": region_id,
        "summary": summary,
        "total": len(enterprises),
        "warning_rate": round(
            (summary["severe"] + summary["moderate"]) / max(len(enterprises), 1) * 100,
            2,
        ),
    }
