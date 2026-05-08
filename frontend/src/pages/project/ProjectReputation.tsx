import { Card, Select, Tag, Row, Col, Statistic, Progress } from 'antd';
import ReactECharts from 'echarts-for-react';
import { useState } from 'react';

function ProjectReputation() {
  const [projectId, setProjectId] = useState(1);

  const sentimentOption = {
    title: { text: '情感分析趋势', left: 'center' },
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: ['1月', '2月', '3月', '4月', '5月', '6月'],
    },
    yAxis: { type: 'value', name: '评价数量', max: 500 },
    series: [
      {
        name: '正面',
        type: 'line',
        data: [320, 350, 380, 410, 420, 450],
        itemStyle: { color: '#52c41a' },
        areaStyle: { color: 'rgba(82, 196, 26, 0.2)' },
      },
      {
        name: '中性',
        type: 'line',
        data: [80, 75, 70, 65, 60, 55],
        itemStyle: { color: '#faad14' },
      },
      {
        name: '负面',
        type: 'line',
        data: [40, 35, 30, 25, 20, 15],
        itemStyle: { color: '#f5222d' },
      },
    ],
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
  };

  const wordCloudData = [
    { name: '物业好', value: 100, itemStyle: { color: '#1890ff' } },
    { name: '交通便利', value: 95, itemStyle: { color: '#52c41a' } },
    { name: '户型合理', value: 88, itemStyle: { color: '#faad14' } },
    { name: '环境优美', value: 85, itemStyle: { color: '#f5222d' } },
    { name: '配套齐全', value: 80, itemStyle: { color: '#722ed1' } },
    { name: '价格合理', value: 75, itemStyle: { color: '#13c2c2' } },
    { name: '绿化好', value: 70, itemStyle: { color: '#eb2f96' } },
    { name: '隔音差', value: 30, itemStyle: { color: '#999' } },
    { name: '停车难', value: 25, itemStyle: { color: '#999' } },
    { name: '学区远', value: 20, itemStyle: { color: '#999' } },
  ];

  const tagCloudOption = {
    title: { text: '关键词云图', left: 'center' },
    series: [{
      type: 'wordCloud',
      shape: 'circle',
      left: 'center',
      top: 'center',
      width: '90%',
      height: '80%',
      right: null,
      bottom: null,
      sizeRange: [12, 50],
      rotationRange: [-90, 90],
      rotationStep: 45,
      gridSize: 8,
      drawOutOfBound: false,
      textStyle: {
        normal: {
          fontFamily: 'sans-serif',
          fontWeight: 'bold',
        },
        emphasis: {
          shadowBlur: 10,
          shadowColor: '#333',
        },
      },
      data: wordCloudData,
    }],
  };

  return (
    <div>
      <h1 style={{ marginBottom: 24 }}>项目口碑分析</h1>

      <Card style={{ marginBottom: 16 }}>
        <Select
          style={{ width: 200 }}
          value={projectId}
          onChange={setProjectId}
          options={[
            { label: '万科·城市之光', value: 1 },
            { label: '恒大·御景湾', value: 2 },
            { label: '碧桂园·天玺', value: 3 },
          ]}
        />
      </Card>

      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={12} sm={6}>
          <Card>
            <Statistic title="总评价数" value={520} suffix="条" />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card>
            <Statistic title="好评率" value={86.5} suffix="%" valueStyle={{ color: '#52c41a' }} />
            <Progress percent={86.5} showInfo={false} strokeColor="#52c41a" />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card>
            <Statistic title="推荐指数" value={4.5} suffix="/5" valueStyle={{ color: '#faad14' }} />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card>
            <Statistic title="本月新增" value={65} suffix="条" />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="情感分析趋势">
            <ReactECharts option={sentimentOption} style={{ height: 350 }} />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="关键词云图">
            <ReactECharts option={tagCloudOption} style={{ height: 350 }} />
          </Card>
        </Col>
      </Row>

      <Card title="评价维度分析" style={{ marginTop: 16 }}>
        <Row gutter={[16, 16]}>
          {[
            { label: '建筑质量', score: 88, color: '#52c41a' },
            { label: '户型设计', score: 85, color: '#1890ff' },
            { label: '物业服务', score: 92, color: '#52c41a' },
            { label: '周边配套', score: 78, color: '#faad14' },
            { label: '交通便利', score: 90, color: '#52c41a' },
            { label: '环境绿化', score: 82, color: '#1890ff' },
          ].map((item) => (
            <Col xs={12} sm={8} key={item.label}>
              <Card size="small">
                <div style={{ marginBottom: 8 }}>
                  <Tag color={item.color}>{item.label}</Tag>
                </div>
                <Progress percent={item.score} strokeColor={item.color} />
              </Card>
            </Col>
          ))}
        </Row>
      </Card>
    </div>
  );
}

export default ProjectReputation;
