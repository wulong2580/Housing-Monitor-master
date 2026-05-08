import { Card, Select } from 'antd';
import ReactECharts from 'echarts-for-react';
import { useState } from 'react';

function CustomerDistribution() {
  const [viewType, setViewType] = useState<'region' | 'income' | 'need'>('region');

  const regionOption = {
    title: { text: '客户区域分布', left: 'center' },
    tooltip: { trigger: 'item' },
    series: [{
      name: '区域分布',
      type: 'pie',
      radius: '60%',
      data: [
        { value: 350, name: '环翠区', itemStyle: { color: '#1890ff' } },
        { value: 280, name: '文登区', itemStyle: { color: '#52c41a' } },
        { value: 200, name: '荣成市', itemStyle: { color: '#faad14' } },
        { value: 120, name: '乳山市', itemStyle: { color: '#f5222d' } },
        { value: 50, name: '其他', itemStyle: { color: '#722ed1' } },
      ],
      label: {
        formatter: '{b}\n{c}人\n({d}%)',
      },
    }],
  };

  const incomeOption = {
    title: { text: '客户收入水平分布', left: 'center' },
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: ['5000以下', '5000-8000', '8000-12000', '12000-20000', '20000以上'],
    },
    yAxis: { type: 'value', name: '客户数量' },
    series: [{
      name: '客户数量',
      type: 'bar',
      data: [80, 220, 350, 200, 100],
      itemStyle: {
        color: (params: any) => {
          const colors = ['#8c8c8c', '#1890ff', '#52c41a', '#faad14', '#f5222d'];
          return colors[params.dataIndex];
        },
      },
      label: { show: true, position: 'top' },
    }],
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
  };

  const needRegionOption = {
    title: { text: '需求类型×区域分布', left: 'center' },
    tooltip: { trigger: 'axis' },
    legend: { data: ['刚需', '改善性', '学区', '投资'], bottom: 5 },
    xAxis: {
      type: 'category',
      data: ['环翠区', '文登区', '荣成市', '乳山市'],
    },
    yAxis: { type: 'value', name: '客户数量' },
    series: [
      {
        name: '刚需',
        type: 'bar',
        stack: 'total',
        data: [150, 120, 100, 80],
        itemStyle: { color: '#1890ff' },
      },
      {
        name: '改善性',
        type: 'bar',
        stack: 'total',
        data: [100, 80, 50, 20],
        itemStyle: { color: '#52c41a' },
      },
      {
        name: '学区',
        type: 'bar',
        stack: 'total',
        data: [60, 50, 25, 15],
        itemStyle: { color: '#faad14' },
      },
      {
        name: '投资',
        type: 'bar',
        stack: 'total',
        data: [40, 30, 15, 5],
        itemStyle: { color: '#f5222d' },
      },
    ],
    grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
  };

  const currentOption = viewType === 'region' ? regionOption :
                        viewType === 'income' ? incomeOption : needRegionOption;

  return (
    <div>
      <h1 style={{ marginBottom: 24 }}>客户群体分布</h1>

      <Card style={{ marginBottom: 16 }}>
        <Select
          style={{ width: 150 }}
          value={viewType}
          onChange={setViewType}
          options={[
            { label: '区域分布', value: 'region' },
            { label: '收入分布', value: 'income' },
            { label: '需求×区域', value: 'need' },
          ]}
        />
      </Card>

      <Card>
        <ReactECharts option={currentOption} style={{ height: 450 }} />
      </Card>

      <Card title="客户群体特征总结" style={{ marginTop: 16 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
          <Card size="small" headStyle={{ background: '#e6f7ff' }} title="环翠区主力客群">
            <p><strong>类型:</strong> 改善型 + 学区</p>
            <p><strong>特征:</strong> 本地改善 + 外地学区</p>
            <p><strong>预算:</strong> 120-200万</p>
          </Card>
          <Card size="small" headStyle={{ background: '#f6ffed' }} title="文登区主力客群">
            <p><strong>类型:</strong> 刚需 + 改善型</p>
            <p><strong>特征:</strong> 本地青年 + 中年改善</p>
            <p><strong>预算:</strong> 80-150万</p>
          </Card>
          <Card size="small" headStyle={{ background: '#fffbe6' }} title="荣成市主力客群">
            <p><strong>类型:</strong> 刚需为主</p>
            <p><strong>特征:</strong> 首套房 + 性价比</p>
            <p><strong>预算:</strong> 70-120万</p>
          </Card>
          <Card size="small" headStyle={{ background: '#f9f0ff' }} title="乳山市主力客群">
            <p><strong>类型:</strong> 刚需 + 养老</p>
            <p><strong>特征:</strong> 本地刚需 + 异地养老</p>
            <p><strong>预算:</strong> 60-100万</p>
          </Card>
        </div>
      </Card>
    </div>
  );
}

export default CustomerDistribution;
