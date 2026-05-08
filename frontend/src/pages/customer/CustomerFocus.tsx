import { Card } from 'antd';
import ReactECharts from 'echarts-for-react';

function CustomerFocus() {
  const focusOption = {
    title: { text: '客户关注点分布', left: 'center' },
    tooltip: { trigger: 'item' },
    series: [{
      name: '关注点',
      type: 'pie',
      radius: ['40%', '70%'],
      data: [
        { value: 850, name: '价格', itemStyle: { color: '#f5222d' } },
        { value: 720, name: '地段', itemStyle: { color: '#1890ff' } },
        { value: 650, name: '户型', itemStyle: { color: '#52c41a' } },
        { value: 580, name: '配套', itemStyle: { color: '#faad14' } },
        { value: 420, name: '交通', itemStyle: { color: '#722ed1' } },
        { value: 350, name: '学区', itemStyle: { color: '#13c2c2' } },
        { value: 280, name: '环境', itemStyle: { color: '#eb2f96' } },
        { value: 150, name: '物业', itemStyle: { color: '#fa8c16' } },
      ],
      label: {
        formatter: '{b}\n{c}次\n({d}%)',
      },
      roseType: 'area',
    }],
  };

  const ageFocusOption = {
    title: { text: '不同年龄段关注点对比', left: 'center' },
    tooltip: { trigger: 'axis' },
    legend: { data: ['25-30岁', '31-35岁', '36-40岁', '40岁以上'], bottom: 5 },
    radar: {
      indicator: [
        { name: '价格', max: 100 },
        { name: '地段', max: 100 },
        { name: '户型', max: 100 },
        { name: '配套', max: 100 },
        { name: '交通', max: 100 },
        { name: '学区', max: 100 },
        { name: '环境', max: 100 },
        { name: '物业', max: 100 },
      ],
    },
    series: [{
      name: '年龄段',
      type: 'radar',
      data: [
        {
          value: [95, 70, 75, 60, 85, 50, 55, 40],
          name: '25-30岁',
          areaStyle: { color: 'rgba(24, 144, 255, 0.3)' },
        },
        {
          value: [85, 75, 80, 70, 75, 80, 65, 55],
          name: '31-35岁',
          areaStyle: { color: 'rgba(82, 196, 26, 0.3)' },
        },
        {
          value: [70, 80, 85, 75, 65, 85, 75, 65],
          name: '36-40岁',
          areaStyle: { color: 'rgba(250, 173, 20, 0.3)' },
        },
        {
          value: [55, 85, 80, 85, 60, 70, 90, 75],
          name: '40岁以上',
          areaStyle: { color: 'rgba(245, 34, 45, 0.3)' },
        },
      ],
    }],
  };

  const trendOption = {
    title: { text: '关注点趋势变化', left: 'center' },
    tooltip: { trigger: 'axis' },
    legend: { data: ['价格', '地段', '户型', '配套', '学区'], bottom: 5 },
    xAxis: {
      type: 'category',
      data: ['Q1', 'Q2', 'Q3', 'Q4'],
    },
    yAxis: { type: 'value', name: '关注度指数' },
    series: [
      {
        name: '价格',
        type: 'line',
        data: [90, 88, 85, 85],
        itemStyle: { color: '#f5222d' },
        smooth: true,
      },
      {
        name: '地段',
        type: 'line',
        data: [75, 76, 78, 72],
        itemStyle: { color: '#1890ff' },
        smooth: true,
      },
      {
        name: '户型',
        type: 'line',
        data: [70, 72, 75, 78],
        itemStyle: { color: '#52c41a' },
        smooth: true,
      },
      {
        name: '配套',
        type: 'line',
        data: [65, 68, 70, 58],
        itemStyle: { color: '#faad14' },
        smooth: true,
      },
      {
        name: '学区',
        type: 'line',
        data: [60, 65, 75, 82],
        itemStyle: { color: '#722ed1' },
        smooth: true,
      },
    ],
    grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
  };

  return (
    <div>
      <h1 style={{ marginBottom: 24 }}>客户关注点分析</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 16 }}>
        <Card title="关注点分布">
          <ReactECharts option={focusOption} style={{ height: 450 }} />
        </Card>
        <Card title="不同年龄段关注点对比">
          <ReactECharts option={ageFocusOption} style={{ height: 450 }} />
        </Card>
      </div>

      <Card title="关注点趋势变化" style={{ marginTop: 16 }}>
        <ReactECharts option={trendOption} style={{ height: 350 }} />
      </Card>

      <Card title="关注点详细分析" style={{ marginTop: 16 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
          {[
            { name: '价格', percent: 85, color: '#f5222d', desc: '始终是首要考虑因素，预算内性价比最优' },
            { name: '地段', percent: 72, color: '#1890ff', desc: '决定升值潜力和生活便利性' },
            { name: '户型', percent: 65, color: '#52c41a', desc: '影响居住舒适度，功能布局合理' },
            { name: '配套', percent: 58, color: '#faad14', desc: '商业、教育、医疗等生活配套' },
            { name: '交通', percent: 42, color: '#722ed1', desc: '通勤便利性，地铁房更受欢迎' },
            { name: '学区', percent: 35, color: '#13c2c2', desc: '有孩家庭重点考虑，Q4关注度上升' },
            { name: '环境', percent: 28, color: '#eb2f96', desc: '小区环境和周边自然景观' },
            { name: '物业', percent: 15, color: '#fa8c16', desc: '后期居住体验的重要保障' },
          ].map((item) => (
            <Card key={item.name} size="small">
              <div style={{ marginBottom: 8 }}>
                <span style={{ fontWeight: 'bold', color: item.color }}>{item.name}</span>
                <span style={{ float: 'right', color: '#999' }}>{item.percent}%</span>
              </div>
              <p style={{ fontSize: 12, color: '#666', margin: 0 }}>{item.desc}</p>
            </Card>
          ))}
        </div>
      </Card>
    </div>
  );
}

export default CustomerFocus;
