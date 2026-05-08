import { Card, Select } from 'antd';
import ReactECharts from 'echarts-for-react';
import { useState } from 'react';

function CompetitorPrice() {
  const [regionId, setRegionId] = useState(2);

  const sensitivityOption = {
    title: { text: '价格敏感性分析', left: 'center' },
    tooltip: { trigger: 'axis' },
    legend: { data: ['销量', '价格'], bottom: 10 },
    xAxis: {
      type: 'category',
      data: ['8000', '10000', '12000', '14000', '16000', '18000', '20000'],
      name: '价格(元/㎡)',
    },
    yAxis: [
      { type: 'value', name: '销量(套)', position: 'left' },
      { type: 'value', name: '价格指数', position: 'right' },
    ],
    series: [
      {
        name: '销量',
        type: 'bar',
        data: [150, 180, 200, 170, 120, 80, 50],
        itemStyle: { color: '#1890ff' },
      },
      {
        name: '价格',
        type: 'line',
        yAxisIndex: 1,
        data: [100, 100, 100, 100, 100, 100, 100],
        itemStyle: { color: '#f5222d' },
      },
    ],
    grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
  };

  const roiOption = {
    title: { text: '投资回报率分析', left: 'center' },
    tooltip: { trigger: 'axis' },
    radar: {
      indicator: [
        { name: '价格增值', max: 100 },
        { name: '租金收益', max: 100 },
        { name: '流动性', max: 100 },
        { name: '抗风险性', max: 100 },
        { name: '地段价值', max: 100 },
      ],
    },
    series: [{
      name: '竞品对比',
      type: 'radar',
      data: [
        {
          value: [85, 70, 80, 75, 90],
          name: '万科',
          areaStyle: { color: 'rgba(24, 144, 255, 0.3)' },
        },
        {
          value: [75, 65, 75, 70, 80],
          name: '恒大',
          areaStyle: { color: 'rgba(82, 196, 26, 0.3)' },
        },
        {
          value: [80, 75, 70, 72, 85],
          name: '碧桂园',
          areaStyle: { color: 'rgba(250, 173, 20, 0.3)' },
        },
      ],
    }],
  };

  return (
    <div>
      <h1 style={{ marginBottom: 24 }}>竞品价格分析</h1>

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
            { label: '高新技术开发区', value: 6 },
            { label: '经济技术开发区', value: 7 },
          ]}
        />
      </Card>

      <Card title="价格敏感性分析" style={{ marginBottom: 16 }}>
        <ReactECharts option={sensitivityOption} style={{ height: 400 }} />
      </Card>

      <Card title="投资回报率分析">
        <ReactECharts option={roiOption} style={{ height: 450 }} />
      </Card>

      <Card title="分析结论" style={{ marginTop: 16 }}>
        <p>基于价格敏感性和投资回报率分析：</p>
        <ul>
          <li><strong>最优价格区间</strong>: 12000-14000元/㎡，销量与价格平衡最佳</li>
          <li><strong>高端市场</strong>: 16000元/㎡以上，目标客群为高净值人群</li>
          <li><strong>性价比市场</strong>: 10000-12000元/㎡，刚需客群首选</li>
          <li><strong>投资建议</strong>: 重点关注地段价值高、租金收益稳定的项目</li>
        </ul>
      </Card>
    </div>
  );
}

export default CompetitorPrice;
