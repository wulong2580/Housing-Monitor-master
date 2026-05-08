import { Card, Select, Row, Col, Statistic } from 'antd';
import ReactECharts from 'echarts-for-react';
import { useState } from 'react';
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';

function TransactionProsperity() {
  const [projectId, setProjectId] = useState(1);

  const trendOption = {
    title: { text: '销售进度趋势', left: 'center' },
    tooltip: { trigger: 'axis' },
    legend: { data: ['成交量', '成交价'], bottom: 10 },
    xAxis: {
      type: 'category',
      data: ['1月', '2月', '3月', '4月', '5月', '6月'],
    },
    yAxis: [
      { type: 'value', name: '成交量(套)', position: 'left' },
      { type: 'value', name: '成交价(万)', position: 'right' },
    ],
    series: [
      {
        name: '成交量',
        type: 'bar',
        data: [45, 52, 68, 75, 82, 95],
        itemStyle: { color: '#1890ff' },
      },
      {
        name: '成交价',
        type: 'line',
        yAxisIndex: 1,
        data: [128, 130, 132, 135, 138, 142],
        itemStyle: { color: '#52c41a' },
        smooth: true,
      },
    ],
    grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
  };

  const cycleOption = {
    title: { text: '成交周期分析', left: 'center' },
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: ['1月', '2月', '3月', '4月', '5月', '6月'],
    },
    yAxis: { type: 'value', name: '平均周期(天)' },
    series: [{
      name: '成交周期',
      type: 'line',
      data: [45, 42, 38, 35, 32, 28],
      itemStyle: { color: '#faad14' },
      smooth: true,
      areaStyle: { color: 'rgba(250, 173, 20, 0.2)' },
      markLine: {
        data: [{ yAxis: 30, lineStyle: { color: '#52c41a' }, label: { formatter: '健康线' } }],
      },
    }],
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
  };

  const compareOption = {
    title: { text: '与竞品对比', left: 'center' },
    tooltip: { trigger: 'axis' },
    legend: { data: ['本项目', '竞品A', '竞品B'], bottom: 10 },
    xAxis: {
      type: 'category',
      data: ['1月', '2月', '3月', '4月', '5月', '6月'],
    },
    yAxis: { type: 'value', name: '成交量(套)' },
    series: [
      {
        name: '本项目',
        type: 'line',
        data: [45, 52, 68, 75, 82, 95],
        itemStyle: { color: '#1890ff' },
        smooth: true,
      },
      {
        name: '竞品A',
        type: 'line',
        data: [38, 42, 48, 55, 58, 62],
        itemStyle: { color: '#52c41a' },
        smooth: true,
      },
      {
        name: '竞品B',
        type: 'line',
        data: [42, 45, 50, 52, 55, 58],
        itemStyle: { color: '#faad14' },
        smooth: true,
      },
    ],
    grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
  };

  return (
    <div>
      <h1 style={{ marginBottom: 24 }}>交易景气分析</h1>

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
            <Statistic
              title="本月成交量"
              value={95}
              suffix="套"
              valueStyle={{ color: '#52c41a' }}
              prefix={<ArrowUpOutlined />}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card>
            <Statistic
              title="成交均价"
              value={142}
              suffix="万"
              valueStyle={{ color: '#faad14' }}
              prefix={<ArrowUpOutlined />}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card>
            <Statistic
              title="平均成交周期"
              value={28}
              suffix="天"
              valueStyle={{ color: '#52c41a' }}
              prefix={<ArrowDownOutlined />}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card>
            <Statistic
              title="销售进度"
              value={68}
              suffix="%"
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="销售进度趋势">
            <ReactECharts option={trendOption} style={{ height: 350 }} />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="成交周期分析">
            <ReactECharts option={cycleOption} style={{ height: 350 }} />
          </Card>
        </Col>
      </Row>

      <Card title="与竞品对比" style={{ marginTop: 16 }}>
        <ReactECharts option={compareOption} style={{ height: 350 }} />
      </Card>

      <Card title="景气度评估" style={{ marginTop: 16 }}>
        <p><strong>景气度评级:</strong> <span style={{ color: '#52c41a', fontSize: 18, fontWeight: 'bold' }}>★★★★★</span></p>
        <p><strong>核心指标:</strong></p>
        <ul>
          <li>销售速度: 快于区域平均水平30%</li>
          <li>价格走势: 稳步上涨，涨幅5.6%</li>
          <li>成交周期: 缩短至28天，低于区域平均</li>
          <li>库存压力: 轻度，去化周期约4个月</li>
        </ul>
        <p><strong>建议:</strong> 当前景气度较高，建议保持现有价格策略，适度加快推盘节奏</p>
      </Card>
    </div>
  );
}

export default TransactionProsperity;
