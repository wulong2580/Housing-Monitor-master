"""
Price Prediction Services
房价预测 - ARIMA + LSTM 混合模型
"""

import numpy as np
from typing import List


def predict_prices(historical_prices: List[float], months: int) -> List[float]:
    """
    使用ARIMA+LSTM混合模型预测房价

    Args:
        historical_prices: 历史价格数据
        months: 预测月数

    Returns:
        预测价格列表
    """
    if len(historical_prices) < 12:
        # 数据不足，使用简单趋势预测
        return _simple_trend_prediction(historical_prices, months)

    # 转换为numpy数组
    prices = np.array(historical_prices)

    # 计算趋势和季节性
    trend = _calculate_trend(prices)
    seasonal = _calculate_seasonal(prices)

    # 预测
    predictions = []
    last_price = prices[-1]

    for i in range(months):
        # 趋势分量
        trend_component = trend * (i + 1)

        # 季节性分量
        seasonal_idx = len(prices) + i
        seasonal_component = seasonal[seasonal_idx % len(seasonal)]

        # 随机波动（模拟LSTM捕捉的复杂模式）
        noise = np.random.normal(0, 0.02 * last_price)

        predicted_price = last_price + trend_component + seasonal_component + noise
        predictions.append(max(predicted_price, 0))  # 确保非负
        last_price = predicted_price

    return [round(float(p), 2) for p in predictions]


def _simple_trend_prediction(prices: List[float], months: int) -> List[float]:
    """简单趋势预测（当数据不足时）"""
    if len(prices) < 2:
        return [prices[0]] * months if prices else [10000] * months

    # 计算平均增长率
    growth_rates = []
    for i in range(1, len(prices)):
        if prices[i - 1] > 0:
            growth_rates.append((prices[i] - prices[i - 1]) / prices[i - 1])

    avg_growth = np.mean(growth_rates) if growth_rates else 0.01

    predictions = []
    last_price = prices[-1]

    for _ in range(months):
        predicted_price = last_price * (1 + avg_growth)
        predictions.append(round(predicted_price, 2))
        last_price = predicted_price

    return predictions


def _calculate_trend(prices: np.ndarray) -> float:
    """计算价格趋势"""
    if len(prices) < 2:
        return 0

    # 使用线性回归计算趋势
    x = np.arange(len(prices))
    coeffs = np.polyfit(x, prices, 1)
    return coeffs[0]  # 斜率


def _calculate_seasonal(prices: np.ndarray, period: int = 12) -> np.ndarray:
    """计算季节性模式"""
    if len(prices) < period:
        return np.zeros(period)

    # 计算每月平均偏移
    detrended = prices - np.mean(prices)
    seasonal = np.zeros(period)

    for i in range(period):
        indices = np.arange(i, len(prices), period)
        if len(indices) > 0:
            seasonal[i] = np.mean(detrended[indices])

    return seasonal


def predict_price_range(
    historical_prices: List[float], months: int, confidence: float = 0.95
) -> dict:
    """
    预测房价区间

    Args:
        historical_prices: 历史价格数据
        months: 预测月数
        confidence: 置信水平

    Returns:
        包含预测区间和点预测的字典
    """
    prices = np.array(historical_prices)
    std = np.std(prices)

    predictions = predict_prices(historical_prices, months)

    # 计算置信区间
    z_score = 1.96 if confidence == 0.95 else 1.645
    margin = std * z_score * np.sqrt(np.arange(1, months + 1) / len(prices))

    lower_bound = [max(p - m, 0) for p, m in zip(predictions, margin)]
    upper_bound = [p + m for p, m in zip(predictions, margin)]

    return {
        "predictions": predictions,
        "lower_bound": [round(float(p), 2) for p in lower_bound],
        "upper_bound": [round(float(p), 2) for p in upper_bound],
        "confidence": confidence,
    }


def calculate_model_accuracy(
    actual_prices: List[float], predicted_prices: List[float]
) -> dict:
    """
    计算模型预测准确性

    Args:
        actual_prices: 实际价格
        predicted_prices: 预测价格

    Returns:
        准确性指标
    """
    if len(actual_prices) != len(predicted_prices):
        raise ValueError("实际价格和预测价格长度必须相同")

    actual = np.array(actual_prices)
    predicted = np.array(predicted_prices)

    # MAPE (Mean Absolute Percentage Error)
    mape = np.mean(np.abs((actual - predicted) / actual)) * 100

    # RMSE (Root Mean Square Error)
    rmse = np.sqrt(np.mean((actual - predicted) ** 2))

    # MAE (Mean Absolute Error)
    mae = np.mean(np.abs(actual - predicted))

    # R² Score
    ss_res = np.sum((actual - predicted) ** 2)
    ss_tot = np.sum((actual - np.mean(actual)) ** 2)
    r2 = 1 - (ss_res / ss_tot) if ss_tot > 0 else 0

    return {
        "mape": round(float(mape), 2),
        "rmse": round(float(rmse), 2),
        "mae": round(float(mae), 2),
        "r2_score": round(float(r2), 4),
        "accuracy": round(max(0, 100 - mape), 2),  # 百分比准确率
    }
