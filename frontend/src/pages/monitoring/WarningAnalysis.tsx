import { Card, Row, Col, Select, Table, Tag, Space } from 'antd';
import ReactECharts from 'echarts-for-react';
import { useState, useEffect } from 'react';
import { getRegions } from '@/services/api';

interface RiskItem {
  area: string;
  riskLevel: string;
  priceChange: number;
  supplyDemand: number;
  policyRisk: number;
  score: number;
}

function WarningAnalysis() {
  const [regions, setRegions] = useState<any[]>([]);
  const [selectedRegion, setSelectedRegion] = useState<number>(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchRegions = async () => {
      setLoading(true);
      try {
        const data = await getRegions();
        setRegions(data);
        if (data.length > 0) setSelectedRegion(data[0].id);
      } catch (error) {
        console.error('Failed to fetch regions:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchRegions();
  }, []);

  const region = regions.find((r) => r.id === selectedRegion);

  const riskData: RiskItem[] = [
    { area: '环翠区', riskLevel: '高', priceChange: -12.5, supplyDemand: 85, policyRisk: 70, score: 78 },
    { area: '文登区', riskLevel: '中', priceChange: -5.2, supplyDemand: 62, policyRisk: 45, score: 54 },
    { area: '荣成市', riskLevel: '低', priceChange: 2.1, supplyDemand: 40, policyRisk: 25, score: 32 },
    { area: '乳山市', riskLevel: '中', priceChange: -3.8, supplyDemand: 55, policyRisk: 40, score: 48 },
    { area: '威海经技', riskLevel: '低', priceChange: 1.5, supplyDemand: 35, policyRisk: 20, score: 28 },
  ];

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case '高': return 'error';
      case '中': return 'warning';
      case '低': return 'success';
      default: return 'default';
    }
  };

  const trendOption = {
    title: { text: '风险趋势分析', left: 'center' },
    tooltip: { trigger: 'axis' },
    legend: { data: ['价格风险', '供需风险', '政策风险'], bottom: 10 },
    xAxis: {
      type: 'category',
      data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
    },
    yAxis: { type: 'value', name: '风险指数', max: 100 },
    series: [
      {
        name: '价格风险',
        type: 'line',
        data: [45, 48, 52, 55, 58, 62, 65, 68, 70, 72, 75, 78],
        smooth: true,
        itemStyle: { color: '#ff4d4f' },
      },
      {
        name: '供需风险',
        type: 'line',
        data: [50, 52, 55, 58, 60, 62, 64, 66, 68, 70, 72, 74],
        smooth: true,
        itemStyle: { color: '#faad14' },
      },
      {
        name: '政策风险',
        type: 'line',
        data: [30, 32, 35, 38, 40, 42, 45, 48, 50, 52, 55, 58],
        smooth: true,
        itemStyle: { color: '#52c41a' },
      },
    ],
  };

  const gaugeOption = {
    title: { text: '当前综合风险指数', left: 'center' },
    series: [{
      type: 'gauge',
      startAngle: 180,
      endAngle: 0,
      min: 0,
      max: 100,
      splitNumber: 5,
      axisLine: {
        lineStyle: {
          width: 30,
          color: [
            [0.3, '#52c41a'],
            [0.7, '#faad14'],
            [1, '#ff4d4f'],
          ],
        },
      },
      pointer: {
        itemStyle: { color: 'auto' },
      },
      axisTick: { distance: -30, length: 8, lineStyle: { color: '#fff', width: 2 } },
      splitLine: { distance: -30, length: 30, lineStyle: { color: '#fff', width: 4 } },
      axisLabel: { distance: -15, color: 'auto', fontSize: 14 },
      detail: {
        valueAnimation: true,
        formatter: '{value}',
        color: 'auto',
        fontSize: 30,
        offsetCenter: [0, '80%'],
      },
      data: [{ value: 72, name: '风险等级' }],
    }],
  };

  const columns = [
    { title: '区域', dataIndex: 'area', key: 'area' },
    { title: '风险等级', dataIndex: 'riskLevel', key: 'riskLevel',
      render: (level: string) => <Tag color={getRiskLevelColor(level)}>{level}</Tag>,
    },
    { title: '价格变化(%)', dataIndex: 'priceChange', key: 'priceChange',
      render: (val: number) => <span style={{ color: val < 0 ? '#ff4d4f' : '#52c41a' }}>{val}%</span>,
    },
    { title: '供需指数', dataIndex: 'supplyDemand', key: 'supplyDemand' },
    { title: '政策风险', dataIndex: 'policyRisk', key: 'policyRisk' },
    { title: '综合评分', dataIndex: 'score', key: 'score',
      render: (val: number) => <Tag color={val > 60 ? 'error' : val > 40 ? 'warning' : 'success'}>{val}</Tag>,
    },
  ];

  return (
    <div>
      <Row gutter={[16, 16]}>
        <Col span={24}>
          <Card
            title="预警分析"
            extra={
              <Space>
                <span>区域:</span>
                <Select
                  style={{ width: 150 }}
                  value={selectedRegion}
                  onChange={setSelectedRegion}
                  loading={loading}
                >
                  {regions.map((r) => (
                    <Select.Option key={r.id} value={r.id}>{r.name}</Select.Option>
                  ))}
                </Select>
              </Space>
            }
          >
            <Row gutter={[16, 16]}>
              <Col span={14}>
                <ReactECharts option={trendOption} style={{ height: 350 }} />
              </Col>
              <Col span={10}>
                <ReactECharts option={gaugeOption} style={{ height: 350 }} />
              </Col>
            </Row>
          </Card>
        </Col>

        <Col span={24}>
          <Card title="各区域风险评估">
            <Table
              columns={columns}
              dataSource={riskData}
              rowKey="area"
              pagination={false}
              size="middle"
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default WarningAnalysis;
