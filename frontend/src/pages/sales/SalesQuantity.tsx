import { Card, Select, Row, Col, Statistic } from 'antd';
import ReactECharts from 'echarts-for-react';
import { useState } from 'react';
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';

function SalesQuantity() {
  const [regionId, setRegionId] = useState(2);

  const trendOption = {
    title: { text: '各小区销售数量对比趋势', left: 'center' },
    tooltip: { trigger: 'axis' },
    legend: { data: ['万科·城市之光', '恒大·御景湾', '碧桂园·天玺', '保利·堂悦'], bottom: 5 },
    xAxis: {
      type: 'category',
      data: ['1月', '2月', '3月', '4月', '5月', '6月'],
    },
    yAxis: { type: 'value', name: '销售数量(套)' },
    series: [
      {
        name: '万科·城市之光',
        type: 'line',
        data: [45, 52, 68, 75, 82, 95],
        itemStyle: { color: '#1890ff' },
        smooth: true,
      },
      {
        name: '恒大·御景湾',
        type: 'line',
        data: [38, 42, 48, 55, 58, 62],
        itemStyle: { color: '#52c41a' },
        smooth: true,
      },
      {
        name: '碧桂园·天玺',
        type: 'line',
        data: [32, 35, 40, 45, 48, 52],
        itemStyle: { color: '#faad14' },
        smooth: true,
      },
      {
        name: '保利·堂悦',
        type: 'line',
        data: [28, 30, 35, 38, 42, 45],
        itemStyle: { color: '#f5222d' },
        smooth: true,
      },
    ],
    grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
  };

  const totalOption = {
    title: { text: '累计销售数量对比', left: 'center' },
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: ['万科·城市之光', '恒大·御景湾', '碧桂园·天玺', '保利·堂悦'],
      axisLabel: { rotate: 30 },
    },
    yAxis: { type: 'value', name: '累计销售(套)' },
    series: [{
      name: '累计销售',
      type: 'bar',
      data: [
        { value: 417, itemStyle: { color: '#1890ff' } },
        { value: 303, itemStyle: { color: '#52c41a' } },
        { value: 252, itemStyle: { color: '#faad14' } },
        { value: 218, itemStyle: { color: '#f5222d' } },
      ],
      label: { show: true, position: 'top' },
    }],
    grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
  };

  const momOption = {
    title: { text: '环比增长趋势', left: 'center' },
    tooltip: { trigger: 'axis', formatter: '{b}<br/>{a}: {c}%' },
    xAxis: {
      type: 'category',
      data: ['2月', '3月', '4月', '5月', '6月'],
    },
    yAxis: {
      type: 'value',
      name: '环比增长(%)',
      axisLine: { show: true },
      splitLine: { show: true },
    },
    series: [
      {
        name: '万科·城市之光',
        type: 'bar',
        data: [15.6, 30.8, 10.3, 9.3, 15.9],
        itemStyle: {
          color: (params: any) => params.value >= 0 ? '#52c41a' : '#f5222d',
        },
      },
      {
        name: '恒大·御景湾',
        type: 'bar',
        data: [10.5, 14.3, 14.6, 5.5, 6.9],
        itemStyle: {
          color: (params: any) => params.value >= 0 ? '#52c41a' : '#f5222d',
        },
      },
    ],
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
  };

  return (
    <div>
      <h1 style={{ marginBottom: 24 }}>销售数量分析</h1>

      <Card style={{ marginBottom: 16 }}>
        <Select
          style={{ width: 200 }}
          value={regionId}
          onChange={setRegionId}
          options={[
            { label: '环翠区', value: 2 },
            { label: '文登区', value: 3 },
            { label: '荣成市', value: 4 },
            { label: '乳山市', value: 5 },
          ]}
        />
      </Card>

      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={12} sm={6}>
          <Card>
            <Statistic
              title="区域总销量"
              value={1190}
              suffix="套"
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card>
            <Statistic
              title="月均销量"
              value={198}
              suffix="套"
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card>
            <Statistic
              title="环比增长"
              value={12.5}
              suffix="%"
              valueStyle={{ color: '#52c41a' }}
              prefix={<ArrowUpOutlined />}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card>
            <Statistic
              title="同比去年"
              value={8.3}
              suffix="%"
              valueStyle={{ color: '#faad14' }}
              prefix={<ArrowUpOutlined />}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="销售数量趋势">
            <ReactECharts option={trendOption} style={{ height: 400 }} />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="累计销售对比">
            <ReactECharts option={totalOption} style={{ height: 400 }} />
          </Card>
        </Col>
      </Row>

      <Card title="环比增长趋势" style={{ marginTop: 16 }}>
        <ReactECharts option={momOption} style={{ height: 350 }} />
      </Card>

      <Card title="销售情况总结" style={{ marginTop: 16 }}>
        <p><strong>TOP 1: 万科·城市之光</strong></p>
        <ul>
          <li>6月销量: 95套，环比增长15.9%</li>
          <li>累计销量: 417套，市场份额35%</li>
          <li>趋势: 持续领先，增长稳定</li>
        </ul>
        <p><strong>市场分析:</strong></p>
        <ul>
          <li>品牌开发商项目销售表现更佳</li>
          <li>学区房、地铁房项目销量领先</li>
          <li>价格适中、户型合理的项目最受欢迎</li>
        </ul>
      </Card>
    </div>
  );
}

export default SalesQuantity;
