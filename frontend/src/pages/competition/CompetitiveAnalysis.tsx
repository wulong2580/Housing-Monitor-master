import { Card } from 'antd';
import ReactECharts from 'echarts-for-react';

function CompetitiveAnalysis() {
  const radarOption = {
    title: { text: '企业竞争力对比', left: 'center' },
    tooltip: {},
    legend: { data: ['万科', '恒大', '碧桂园', '保利', '中海'], bottom: 5 },
    radar: {
      indicator: [
        { name: '市场竞争力', max: 100 },
        { name: '智能化程度', max: 100 },
        { name: '建筑质量', max: 100 },
        { name: '开发速度', max: 100 },
        { name: '土地储备', max: 100 },
        { name: '客户满意度', max: 100 },
      ],
    },
    series: [{
      name: '企业对比',
      type: 'radar',
      data: [
        {
          value: [95, 88, 90, 85, 80, 92],
          name: '万科',
          areaStyle: { color: 'rgba(24, 144, 255, 0.3)' },
        },
        {
          value: [85, 82, 78, 90, 88, 80],
          name: '恒大',
          areaStyle: { color: 'rgba(82, 196, 26, 0.3)' },
        },
        {
          value: [88, 85, 82, 88, 85, 85],
          name: '碧桂园',
          areaStyle: { color: 'rgba(250, 173, 20, 0.3)' },
        },
        {
          value: [90, 90, 88, 82, 78, 88],
          name: '保利',
          areaStyle: { color: 'rgba(245, 34, 45, 0.3)' },
        },
        {
          value: [92, 95, 92, 78, 75, 90],
          name: '中海',
          areaStyle: { color: 'rgba(114, 46, 209, 0.3)' },
        },
      ],
    }],
  };

  const barOption = {
    title: { text: '各项指标排名', left: 'center' },
    tooltip: { trigger: 'axis' },
    legend: { data: ['万科', '恒大', '碧桂园', '保利', '中海'], bottom: 5 },
    xAxis: {
      type: 'category',
      data: ['市场竞争力', '智能化程度', '建筑质量', '开发速度', '土地储备', '客户满意度'],
    },
    yAxis: { type: 'value', name: '得分', max: 100 },
    series: [
      {
        name: '万科',
        type: 'bar',
        data: [95, 88, 90, 85, 80, 92],
        itemStyle: { color: '#1890ff' },
      },
      {
        name: '恒大',
        type: 'bar',
        data: [85, 82, 78, 90, 88, 80],
        itemStyle: { color: '#52c41a' },
      },
      {
        name: '碧桂园',
        type: 'bar',
        data: [88, 85, 82, 88, 85, 85],
        itemStyle: { color: '#faad14' },
      },
      {
        name: '保利',
        type: 'bar',
        data: [90, 90, 88, 82, 78, 88],
        itemStyle: { color: '#f5222d' },
      },
      {
        name: '中海',
        type: 'bar',
        data: [92, 95, 92, 78, 75, 90],
        itemStyle: { color: '#722ed1' },
      },
    ],
    grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
  };

  return (
    <div>
      <h1 style={{ marginBottom: 24 }}>竞争态势分析</h1>

      <Card title="企业竞争力雷达图" style={{ marginBottom: 16 }}>
        <ReactECharts option={radarOption} style={{ height: 500 }} />
      </Card>

      <Card title="各项指标对比">
        <ReactECharts option={barOption} style={{ height: 450 }} />
      </Card>

      <Card title="竞争态势总结" style={{ marginTop: 16 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
          <Card size="small" title="万科" headStyle={{ background: '#e6f7ff' }}>
            <p><strong>优势:</strong> 品牌影响力强，客户满意度高</p>
            <p><strong>劣势:</strong> 土地储备相对不足</p>
          </Card>
          <Card size="small" title="恒大" headStyle={{ background: '#f6ffed' }}>
            <p><strong>优势:</strong> 开发速度快，规模扩张迅速</p>
            <p><strong>劣势:</strong> 客户满意度有待提升</p>
          </Card>
          <Card size="small" title="碧桂园" headStyle={{ background: '#fffbe6' }}>
            <p><strong>优势:</strong> 综合实力均衡，土地储备充足</p>
            <p><strong>劣势:</strong> 各项指标都不是最优</p>
          </Card>
          <Card size="small" title="保利" headStyle={{ background: '#fff1f0' }}>
            <p><strong>优势:</strong> 智能化程度高，技术创新能力强</p>
            <p><strong>劣势:</strong> 土地储备不足</p>
          </Card>
          <Card size="small" title="中海" headStyle={{ background: '#f9f0ff' }}>
            <p><strong>优势:</strong> 智能化和建筑质量领先</p>
            <p><strong>劣势:</strong> 开发速度和土地储备需要加强</p>
          </Card>
        </div>
      </Card>
    </div>
  );
}

export default CompetitiveAnalysis;
