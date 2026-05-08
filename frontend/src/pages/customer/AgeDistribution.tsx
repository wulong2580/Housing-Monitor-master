import { Card, Row, Col, Statistic } from 'antd';
import ReactECharts from 'echarts-for-react';

function AgeDistribution() {
  const pieOption = {
    title: { text: '客户年龄分布', left: 'center' },
    tooltip: { trigger: 'item' },
    legend: { bottom: 10 },
    series: [{
      name: '年龄分布',
      type: 'pie',
      radius: ['40%', '70%'],
      data: [
        { value: 280, name: '25-30岁', itemStyle: { color: '#1890ff' } },
        { value: 350, name: '31-35岁', itemStyle: { color: '#52c41a' } },
        { value: 200, name: '36-40岁', itemStyle: { color: '#faad14' } },
        { value: 120, name: '41-45岁', itemStyle: { color: '#f5222d' } },
        { value: 50, name: '45岁以上', itemStyle: { color: '#722ed1' } },
      ],
      label: {
        formatter: '{b}\n{c}人\n({d}%)',
      },
    }],
  };

  const trendOption = {
    title: { text: '年龄分布趋势', left: 'center' },
    tooltip: { trigger: 'axis' },
    legend: { data: ['25-30岁', '31-35岁', '36-40岁', '41-45岁', '45岁以上'], bottom: 5 },
    xAxis: {
      type: 'category',
      data: ['Q1', 'Q2', 'Q3', 'Q4'],
    },
    yAxis: { type: 'value', name: '客户数量' },
    series: [
      {
        name: '25-30岁',
        type: 'line',
        data: [220, 250, 265, 280],
        itemStyle: { color: '#1890ff' },
        smooth: true,
      },
      {
        name: '31-35岁',
        type: 'line',
        data: [300, 320, 335, 350],
        itemStyle: { color: '#52c41a' },
        smooth: true,
      },
      {
        name: '36-40岁',
        type: 'line',
        data: [180, 190, 195, 200],
        itemStyle: { color: '#faad14' },
        smooth: true,
      },
      {
        name: '41-45岁',
        type: 'line',
        data: [100, 110, 115, 120],
        itemStyle: { color: '#f5222d' },
        smooth: true,
      },
      {
        name: '45岁以上',
        type: 'line',
        data: [40, 45, 48, 50],
        itemStyle: { color: '#722ed1' },
        smooth: true,
      },
    ],
    grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
  };

  const genderOption = {
    title: { text: '年龄×性别分布', left: 'center' },
    tooltip: { trigger: 'axis' },
    legend: { data: ['男', '女'], bottom: 10 },
    xAxis: {
      type: 'category',
      data: ['25-30岁', '31-35岁', '36-40岁', '41-45岁', '45岁以上'],
    },
    yAxis: { type: 'value', name: '客户数量' },
    series: [
      {
        name: '男',
        type: 'bar',
        data: [150, 190, 110, 65, 28],
        itemStyle: { color: '#1890ff' },
      },
      {
        name: '女',
        type: 'bar',
        data: [130, 160, 90, 55, 22],
        itemStyle: { color: '#f759ab' },
      },
    ],
    grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
  };

  return (
    <div>
      <h1 style={{ marginBottom: 24 }}>客户年龄分布</h1>

      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={12} sm={6}>
          <Card>
            <Statistic title="25-30岁" value={280} suffix="人" />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card>
            <Statistic title="31-35岁" value={350} suffix="人" valueStyle={{ color: '#52c41a' }} />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card>
            <Statistic title="36-40岁" value={200} suffix="人" />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card>
            <Statistic title="40岁以上" value={170} suffix="人" />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={8}>
          <Card title="年龄分布占比">
            <ReactECharts option={pieOption} style={{ height: 350 }} />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="年龄×性别分布">
            <ReactECharts option={genderOption} style={{ height: 350 }} />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="年龄分布趋势">
            <ReactECharts option={trendOption} style={{ height: 350 }} />
          </Card>
        </Col>
      </Row>

      <Card title="年龄段特征分析" style={{ marginTop: 16 }}>
        <Row gutter={[16, 16]}>
          <Col xs={12} sm={6}>
            <Card size="small" headStyle={{ background: '#e6f7ff' }} title="25-30岁">
              <p><strong>占比:</strong> 28%</p>
              <p><strong>特征:</strong> 年轻刚需族</p>
              <p><strong>需求:</strong> 首套房、交通便利</p>
              <p><strong>承受:</strong> 80-120万</p>
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card size="small" headStyle={{ background: '#f6ffed' }} title="31-35岁">
              <p><strong>占比:</strong> 35%</p>
              <p><strong>特征:</strong> 改善型主力</p>
              <p><strong>需求:</strong> 学区、品质</p>
              <p><strong>承受:</strong> 120-180万</p>
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card size="small" headStyle={{ background: '#fffbe6' }} title="36-40岁">
              <p><strong>占比:</strong> 20%</p>
              <p><strong>特征:</strong> 二次改善</p>
              <p><strong>需求:</strong> 大户型、品质</p>
              <p><strong>承受:</strong> 180-250万</p>
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card size="small" headStyle={{ background: '#f9f0ff' }} title="40岁以上">
              <p><strong>占比:</strong> 17%</p>
              <p><strong>特征:</strong> 高端/养老</p>
              <p><strong>需求:</strong> 豪宅/养老</p>
              <p><strong>承受:</strong> 250万以上</p>
            </Card>
          </Col>
        </Row>
      </Card>
    </div>
  );
}

export default AgeDistribution;
