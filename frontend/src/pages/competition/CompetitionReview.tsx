import { Card } from 'antd';
import ReactECharts from 'echarts-for-react';

function CompetitionReview() {
  const heatmapOption = {
    title: { text: '竞争格局热力图', left: 'center' },
    tooltip: {
      position: 'top',
      formatter: (params: any) => {
        return `${params.name}<br/>竞争强度: ${params.value[2]}`;
      },
    },
    grid: { height: '70%', top: '10%' },
    xAxis: {
      type: 'category',
      data: ['环翠区', '文登区', '荣成市', '乳山市', '高区', '经区'],
      splitArea: { show: true },
    },
    yAxis: {
      type: 'category',
      data: ['万科', '恒大', '碧桂园', '保利', '中海'],
      splitArea: { show: true },
    },
    visualMap: {
      min: 0,
      max: 100,
      calculable: true,
      orient: 'horizontal',
      left: 'center',
      bottom: '5%',
      inRange: {
        color: ['#e0f3f8', '#abd9e9', '#74add1', '#4575b4', '#313695'],
      },
    },
    series: [{
      name: '竞争强度',
      type: 'heatmap',
      data: [
        [0, 0, 85], [1, 0, 72], [2, 0, 65], [3, 0, 58], [4, 0, 78], [5, 0, 82],
        [0, 1, 78], [1, 1, 68], [2, 1, 55], [3, 1, 62], [4, 1, 70], [5, 1, 75],
        [0, 2, 82], [1, 2, 75], [2, 2, 60], [3, 2, 65], [4, 2, 72], [5, 2, 80],
        [0, 3, 75], [1, 3, 70], [2, 3, 58], [3, 3, 60], [4, 3, 68], [5, 3, 73],
        [0, 4, 80], [1, 4, 74], [2, 4, 62], [3, 4, 66], [4, 4, 75], [5, 4, 78],
      ],
      label: { show: false },
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowColor: 'rgba(0, 0, 0, 0.5)',
        },
      },
    }],
  };

  const matrixOption = {
    title: { text: '竞争强度矩阵', left: 'center' },
    tooltip: { trigger: 'item' },
    xAxis: { type: 'value', name: '竞争优势', min: 0, max: 100 },
    yAxis: { type: 'value', name: '市场份额(%)', min: 0, max: 20 },
    series: [{
      type: 'scatter',
      symbolSize: (data: any) => data[2] * 2,
      data: [
        { name: '万科', value: [85, 15, 12], itemStyle: { color: '#1890ff' } },
        { name: '恒大', value: [70, 12, 10], itemStyle: { color: '#52c41a' } },
        { name: '碧桂园', value: [75, 10, 8], itemStyle: { color: '#faad14' } },
        { name: '保利', value: [80, 8, 9], itemStyle: { color: '#f5222d' } },
        { name: '中海', value: [88, 6, 7], itemStyle: { color: '#722ed1' } },
      ],
      label: {
        show: true,
        formatter: '{b}',
        position: 'top',
      },
    }],
    grid: { left: '10%', right: '10%', bottom: '15%', containLabel: true },
  };

  return (
    <div>
      <h1 style={{ marginBottom: 24 }}>竞争复盘</h1>

      <Card title="竞争格局热力图" style={{ marginBottom: 16 }}>
        <ReactECharts option={heatmapOption} style={{ height: 450 }} />
      </Card>

      <Card title="竞争强度矩阵">
        <ReactECharts option={matrixOption} style={{ height: 450 }} />
      </Card>

      <Card title="竞争态势分析" style={{ marginTop: 16 }}>
        <p>基于各区域竞争强度分析：</p>
        <ul>
          <li><strong>环翠区</strong>: 竞争最为激烈，多家头部开发商集中布局</li>
          <li><strong>高新技术开发区</strong>: 新兴热点区域，竞争强度上升较快</li>
          <li><strong>经济技术开发区</strong>: 政策利好区域，开发商关注度提高</li>
          <li><strong>文登区、荣成市</strong>: 竞争相对缓和，发展潜力较大</li>
          <li><strong>乳山市</strong>: 市场规模较小，竞争强度相对较低</li>
        </ul>
      </Card>
    </div>
  );
}

export default CompetitionReview;
