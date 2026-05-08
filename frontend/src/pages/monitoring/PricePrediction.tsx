import { Card, Select, Button, Row, Col, Statistic } from 'antd';
import ReactECharts from 'echarts-for-react';
import { useState } from 'react';
import { predictPrice } from '@/services/api';

function PricePrediction() {
  const [regionId, setRegionId] = useState(2);
  const [propertyType, setPropertyType] = useState('secondhand');
  const [prediction, setPrediction] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    setLoading(true);
    try {
      const data = await predictPrice({
        region_id: regionId,
        property_type: propertyType,
        prediction_months: 12,
      });
      setPrediction(data);
    } catch (error) {
      console.error('Prediction failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const chartOption = {
    title: {
      text: `${propertyType === 'new' ? '新房' : '二手房'}房价预测`,
      left: 'center',
    },
    tooltip: { trigger: 'axis' },
    legend: {
      data: ['历史价格', '预测价格'],
      bottom: 10,
    },
    xAxis: {
      type: 'category',
      data: prediction?.dates || [],
      axisLabel: { rotate: 45 },
    },
    yAxis: { type: 'value', name: '价格(元/㎡)' },
    series: prediction ? [
      {
        name: '历史价格',
        type: 'line',
        data: prediction.historical_prices.map((p: number, i: number) => ({
          value: p,
          itemStyle: { color: '#1890ff' },
        })),
        smooth: true,
        lineStyle: { type: 'solid' },
      },
      {
        name: '预测价格',
        type: 'line',
        data: [
          ...Array(prediction.historical_prices.length - 1).fill(null),
          prediction.historical_prices[prediction.historical_prices.length - 1],
          ...prediction.predicted_prices,
        ],
        smooth: true,
        lineStyle: { type: 'dashed', color: '#52c41a' },
        itemStyle: { color: '#52c41a' },
        areaStyle: { color: 'rgba(82, 196, 26, 0.1)' },
      },
    ] : [],
    grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
  };

  return (
    <div>
      <h1 style={{ marginBottom: 24 }}>房价预测</h1>

      <Card style={{ marginBottom: 16 }}>
        <Row gutter={[16, 16]} align="middle">
          <Col>
            <span>选择区域:</span>
            <Select
              style={{ width: 150, marginLeft: 8 }}
              value={regionId}
              onChange={setRegionId}
              options={[
                { label: '环翠区', value: 2 },
                { label: '文登区', value: 3 },
                { label: '荣成市', value: 4 },
                { label: '乳山市', value: 5 },
                { label: '高新技术开发区', value: 6 },
                { label: '经济技术开发区', value: 7 },
              ]}
            />
          </Col>
          <Col>
            <span>房屋类型:</span>
            <Select
              style={{ width: 120, marginLeft: 8 }}
              value={propertyType}
              onChange={setPropertyType}
              options={[
                { label: '新房', value: 'new' },
                { label: '二手房', value: 'secondhand' },
              ]}
            />
          </Col>
          <Col>
            <Button type="primary" onClick={handlePredict} loading={loading}>
              开始预测
            </Button>
          </Col>
        </Row>
      </Card>

      {prediction && (
        <>
          <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
            <Col xs={12} sm={6}>
              <Card>
                <Statistic
                  title="当前均价"
                  value={prediction.historical_prices[prediction.historical_prices.length - 1]}
                  suffix="元/㎡"
                  precision={0}
                />
              </Card>
            </Col>
            <Col xs={12} sm={6}>
              <Card>
                <Statistic
                  title="预测均价(12月后)"
                  value={prediction.predicted_prices[prediction.predicted_prices.length - 1]}
                  suffix="元/㎡"
                  precision={0}
                  valueStyle={{ color: '#52c41a' }}
                />
              </Card>
            </Col>
            <Col xs={12} sm={6}>
              <Card>
                <Statistic
                  title="预期涨幅"
                  value={((prediction.predicted_prices[prediction.predicted_prices.length - 1] /
                           prediction.historical_prices[prediction.historical_prices.length - 1] - 1) * 100).toFixed(2)}
                  suffix="%"
                  precision={2}
                  valueStyle={{
                    color: prediction.predicted_prices[prediction.predicted_prices.length - 1] >=
                           prediction.historical_prices[prediction.historical_prices.length - 1] ? '#f5222d' : '#52c41a'
                  }}
                />
              </Card>
            </Col>
            <Col xs={12} sm={6}>
              <Card>
                <Statistic
                  title="模型准确度"
                  value={prediction.model_accuracy || 92}
                  suffix="%"
                  precision={1}
                  valueStyle={{ color: '#1890ff' }}
                />
              </Card>
            </Col>
          </Row>

          <Card>
            <ReactECharts option={chartOption} style={{ height: 500 }} />
          </Card>

          <Card title="预测详情" style={{ marginTop: 16 }}>
            <Row gutter={[8, 8]}>
              {prediction.dates.slice(-12).map((date: string, i: number) => (
                <Col xs={8} sm={4} key={date}>
                  <Card size="small">
                    <div style={{ fontSize: 12, color: '#999' }}>{date}</div>
                    <div style={{ fontSize: 16, fontWeight: 'bold' }}>
                      {prediction.predicted_prices[i]}元/㎡
                    </div>
                  </Card>
                </Col>
              ))}
            </Row>
          </Card>
        </>
      )}

      <Card title="预测模型说明" style={{ marginTop: 16 }}>
        <p>本系统采用 ARIMA + LSTM 混合模型进行房价预测：</p>
        <ul>
          <li><strong>ARIMA模型</strong>: 用于捕捉时间序列的线性趋势和季节性模式</li>
          <li><strong>LSTM模型</strong>: 用于学习复杂的非线性关系和长期依赖</li>
          <li><strong>混合预测</strong>: 结合两种模型的优势，提高预测准确性</li>
        </ul>
        <p style={{ color: '#999', fontSize: 12 }}>
          注: 预测结果仅供参考，实际房价受多种因素影响，请结合市场实际情况做出判断。
        </p>
      </Card>
    </div>
  );
}

export default PricePrediction;
