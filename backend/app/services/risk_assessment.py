"""
Risk Assessment Services
企业经营风险识别与预警 - 灰色聚类分析
宏观风险评估 - K指数计算
"""

from typing import List


# 权重表 - 根据文档Table 2
B1_WEIGHTS = {
    "policy_environment": 0.35,
    "economic_environment": 0.25,
    "social_environment": 0.20,
    "legal_environment": 0.20,
}

B2_WEIGHTS = {
    "financial_management": 0.30,
    "project_management": 0.25,
    "organization_management": 0.25,
    "marketing_management": 0.20,
}

B3_WEIGHTS = {
    "unforeseeable_risk": 0.40,
    "sudden_incident": 0.35,
    "force_majeure": 0.25,
}

# 风险控制策略映射表
RISK_CONTROL_MAP = {
    (1, 1, 1): ["风险回避"],
    (1, 1, 2): ["风险回避", "风险转移"],
    (1, 1, 3): ["风险回避", "风险转移"],
    (1, 2, 1): ["风险回避"],
    (1, 2, 2): ["风险回避", "风险分散", "风险转移"],
    (1, 2, 3): ["风险回避", "风险转移"],
    (1, 3, 1): ["风险分散"],
    (1, 3, 2): ["风险分散", "风险自留"],
    (1, 3, 3): ["风险分散", "风险自留"],
    (2, 1, 1): ["风险回避"],
    (2, 1, 2): ["风险回避", "风险转移"],
    (2, 1, 3): ["风险转移"],
    (2, 2, 1): ["风险回避"],
    (2, 2, 2): ["风险转移", "风险分散"],
    (2, 2, 3): ["风险转移", "风险分散"],
    (2, 3, 1): ["风险转移", "风险分散"],
    (2, 3, 2): ["风险分散", "风险自留"],
    (2, 3, 3): ["风险分散", "风险自留"],
    (3, 1, 1): ["风险回避", "风险转移"],
    (3, 1, 2): ["风险转移"],
    (3, 1, 3): ["风险转移", "风险分散"],
    (3, 2, 1): ["风险转移", "风险分散"],
    (3, 2, 2): ["风险分散", "风险自留"],
    (3, 2, 3): ["风险分散", "风险自留"],
    (3, 3, 1): ["风险分散"],
    (3, 3, 2): ["风险分散", "风险自留"],
    (3, 3, 3): ["风险自留"],
}


def calculate_enterprise_risk(scores: dict[str, float]) -> float:
    """
    计算企业风险得分

    Args:
        scores: 各指标得分字典

    Returns:
        加权平均得分
    """
    weights = B1_WEIGHTS if "policy_environment" in scores else (
        B2_WEIGHTS if "financial_management" in scores else B3_WEIGHTS
    )

    weighted_sum = sum(scores.get(k, 0) * weights.get(k, 0) for k in weights.keys())
    return round(weighted_sum, 2)


def get_risk_level(score: float) -> int:
    """
    根据得分确定风险等级

    Args:
        score: 风险得分

    Returns:
        风险等级: 1=严重, 2=较大, 3=一般
    """
    if score >= 2.5:
        return 1
    elif score >= 1.5:
        return 2
    else:
        return 3


def get_risk_control_strategies(b1: float, b2: float, b3: float) -> List[str]:
    """
    根据风险等级组合获取风险控制策略

    Args:
        b1: 外部因素风险得分
        b2: 内部因素风险得分
        b3: 其他因素风险得分

    Returns:
        风险控制策略列表
    """
    b1_level = get_risk_level(b1)
    b2_level = get_risk_level(b2)
    b3_level = get_risk_level(b3)

    key = (b1_level, b2_level, b3_level)
    return RISK_CONTROL_MAP.get(key, ["风险自留"])


def calculate_macro_risk(q1: float, q2: float, q3: float, q4: float) -> dict:
    """
    计算宏观风险K指数

    K = w1*q1 + w2*q2 + w3*q3 + w4*q4
    w1=0.2, w2=0.3, w3=0.2, w4=0.3

    Args:
        q1: 房地产价格增长率/实际GDP增长率
        q2: 房地产贷款增长率
        q3: 居民债务收入比变化率
        q4: 住房抵押贷款余额/GDP变化率

    Returns:
        风险评估结果
    """
    # 权重
    w1, w2, w3, w4 = 0.2, 0.3, 0.2, 0.3

    # 计算K指数
    k = w1 * q1 + w2 * q2 + w3 * q3 + w4 * q4

    # 确定预警级别
    if abs(k) <= 1:
        warning_level = "normal"
        warning_signal = "绿灯区"
        warning_color = "#52c41a"  # green
        suggested_policies = []
    elif abs(k) <= 1.5:
        if k > 0:
            warning_level = "low_risk"
            warning_signal = "粉灯区(偏热)"
            warning_color = "#faad14"  # orange
            suggested_policies = ["适当收紧信贷政策", "加强土地供应管理"]
        else:
            warning_level = "low_risk"
            warning_signal = "浅蓝灯区(偏冷)"
            warning_color = "#1890ff"  # blue
            suggested_policies = ["适度宽松货币政策", "降低首付比例"]
    else:
        if k > 0:
            warning_level = "high_risk"
            warning_signal = "红灯区(过热)"
            warning_color = "#f5222d"  # red
            suggested_policies = [
                "紧缩性货币政策",
                "提高贷款利率",
                "限购、限贷政策",
                "增加土地供应",
            ]
        else:
            warning_level = "high_risk"
            warning_signal = "蓝灯区(过冷)"
            warning_color = "#2f54eb"  # dark blue
            suggested_policies = [
                "宽松性货币政策",
                "降低贷款利率",
                "降低首付比例",
                "购房补贴政策",
            ]

    return {
        "k_index": round(k, 3),
        "warning_level": warning_level,
        "warning_signal": warning_signal,
        "warning_color": warning_color,
        "suggested_policies": suggested_policies,
    }


def generate_risk_report(enterprise_id: int, db_session) -> dict:
    """
    生成企业风险评估报告

    Args:
        enterprise_id: 企业ID
        db_session: 数据库会话

    Returns:
        风险评估报告
    """
    from app.models.enterprise import Enterprise

    enterprise = (
        db_session.query(Enterprise)
        .filter(Enterprise.id == enterprise_id)
        .first()
    )

    if not enterprise:
        return {"error": "Enterprise not found"}

    return {
        "enterprise_id": enterprise.id,
        "enterprise_name": enterprise.name,
        "b1_score": enterprise.risk_level_b1,
        "b2_score": enterprise.risk_level_b2,
        "b3_score": enterprise.risk_level_b3,
        "overall_risk_level": enterprise.overall_risk_level,
        "risk_control_strategies": (
            enterprise.risk_control_strategy.split(",")
            if enterprise.risk_control_strategy
            else []
        ),
        "recommendations": _generate_recommendations(enterprise),
    }


def _generate_recommendations(enterprise) -> List[str]:
    """根据企业风险等级生成建议"""
    recommendations = []

    if enterprise.risk_level_b1 and enterprise.risk_level_b1 >= 2:
        recommendations.append("外部风险较高，建议密切关注政策变化")

    if enterprise.risk_level_b2 and enterprise.risk_level_b2 >= 2:
        recommendations.append("内部管理需要加强，建议优化财务结构")

    if enterprise.risk_level_b3 and enterprise.risk_level_b3 >= 2:
        recommendations.append("需要建立应急机制，应对突发事件")

    return recommendations
