import { Card, Select, Row, Col, Statistic } from 'antd';
import ReactECharts from 'echarts-for-react';
import { useState } from 'react';

function SalesPrice() {
  const [regionId, setRegionId] = useState(2);

  const boxPlotData = [
    {
      name: '万科·城市之光',
      data: [12500, 13200, 13800, 14500, 15800],
      itemStyle: { color: '#1890ff' },
    },
    {
      name: '恒大·御景湾',
      data: [11000, 11800, 12500, 13200, 14500],
      itemStyle: { color: '#52c41a' },
    },
    {
      name: '碧桂园·天玺',
      data: [11800, 12500, 13200, 14000, 15500],
      itemStyle: { color: '#faad14' },
    },
    {
      name: '保利·堂悦',
      data: [12000, 12800, 13500, 14300, 16000],
      itemStyle: { color: '#f5222d' },
    },
  ];

  const boxPlotOption = {
    title: { text: '各小区房价分布箱线图', left: 'center' },
    tooltip: {
      trigger: 'item',
      formatter: (params: any) => {
        if (params.componentSubType === 'series') {
          return `${params.name}<br/>最小值: ${params.data[1]}元/㎡<br/>Q1: ${params.data[2]}元/㎡<br/>中位数: ${params.data[3]}元/㎡<br/>Q3: ${params.data[4]}元/㎡<br/>最大值: ${params.data[5]}元/㎡`;
        }
        return '';
      },
    },
    xAxis: {
      type: 'category',
      data: boxPlotData.map((d) => d.name),
      axisLabel: { rotate: 30 },
    },
    yAxis: { type: 'value', name: '价格(元/㎡)' },
    series: [{
      name: '房价分布',
      type: 'boxplot',
      data: boxPlotData.map((d) => d.data),
      itemStyle: {
        borderColor: (params: any) => boxPlotData[params.dataIndex].itemStyle.color,
      },
      emphasis: {
        itemStyle: {
          borderWidth: 2,
          shadowBlur: 10,
          shadowColor: 'rgba(0, 0, 0, 0.3)',
        },
      },
    }],
    grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
  };

  const scatterOption = {
    title: { text: '价格×面积散点图', left: 'center' },
    tooltip: {
      trigger: 'item',
      formatter: (params: any) => {
        return `${params.data[3]}<br/>面积: ${params.data[0]}㎡<br/>单价: ${params.data[1]}元/㎡<br/>总价: ${params.data[2]}万`;
      },
    },
    xAxis: { type: 'value', name: '面积(㎡)', min: 50, max: 200 },
    yAxis: { type: 'value', name: '单价(元/㎡)', min: 10000, max: 18000 },
    series: [{
      name: '房源',
      type: 'scatter',
      symbolSize: (data: any) => data[0] / 3,
      data: Array.from({ length: 50 }, () => [
        Math.floor(Math.random() * 120) + 60,
        Math.floor(Math.random() * 6000) + 11000,
        Math.floor(Math.random() * 150) + 80,
        '房源',
      ]),
      itemStyle: {
        color: (params: any) => {
          const price = params.data[1];
          return price > 15000 ? '#f5222d' : price > 13000 ? '#faad14' : '#52c41a';
        },
      },
    }],
    grid: { left: '10%', right: '10%', bottom: '15%', containLabel: true },
  };

  const trendOption = {
    title: { text: '均价走势对比', left: 'center' },
    tooltip: { trigger: 'axis' },
    legend: { data: ['万科·城市之光', '恒大·御景湾', '碧桂园·天玺'], bottom: 5 },
    xAxis: {
      type: 'category',
      data: ['1月', '2月', '3月', '4月', '5月', '6月'],
    },
    yAxis: { type: 'value', name: '均价(元/㎡)' },
    series: [
      {
        name: '万科·城市之光',
        type: 'line',
        data: [13200, 13400, 13600, 13800, 14000, 14200],
        itemStyle: { color: '#1890ff' },
        smooth: true,
      },
      {
        name: '恒大·御景湾',
        type: 'line',
        data: [11800, 12000, 12200, 12400, 12600, 12800],
        itemStyle: { color: '#52c41a' },
        smooth: true,
      },
      {
        name: '碧桂园·天玺',
        type: 'line',
        data: [12500, 12700, 12900, 13100, 13300, 13500],
        itemStyle: { color: '#faad14' },
        smooth: true,
      },
    ],
    grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
  };

  return (
    <div>
      <h1 style={{ marginBottom: 24 }}>销售价格分析</h1>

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
              title="区域均价"
              value={13500}
              suffix="元/㎡"
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card>
            <Statistic
              title="最高单价"
              value={16000}
              suffix="元/㎡"
              valueStyle={{ color: '#f5222d' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card>
            <Statistic
              title="最低单价"
              value={11000}
              suffix="元/㎡"
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card>
            <Statistic
              title="价格中位数"
              value={13250}
              suffix="元/㎡"
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="房价分布箱线图">
            <ReactECharts option={boxPlotOption} style={{ height: 400 }} />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="均价走势对比">
            <ReactECharts option={trendOption} style={{ height: 400 }} />
          </Card>
        </Col>
      </Row>

      <Card title="价格×面积分布" style={{ marginTop: 16 }}>
        <ReactECharts option={scatterOption} style={{ height: 500 }} />
      </Card>

      <Card title="价格分析总结" style={{ marginTop: 16 }}>
        <p><strong>价格区间分布:</strong></p>
        <ul>
          <li>低价位(11000-12000元/㎡): 占比20%，主要是刚需产品</li>
          <li>中价位(12000-14000元/㎡): 占比55%，市场主流</li>
          <li>高价位(14000-16000元/㎡): 占比25%，改善型和高端产品</li>
        </ul>
        <p><strong>价格趋势:</strong></p>
        <ul>
          <li>整体呈现稳中有升态势</li>
          <li>品牌开发商项目溢价能力更强</li>
          <li>学区房、地铁房价格保持坚挺</li>
        </ul>
      </Card>
    </div>
  );
}

export default SalesPrice;
