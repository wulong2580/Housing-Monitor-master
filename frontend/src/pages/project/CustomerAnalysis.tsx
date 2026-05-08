import { Card, Select } from 'antd';
import ReactECharts from 'echarts-for-react';
import { useState } from 'react';

function CustomerAnalysis() {
  const [projectId, setProjectId] = useState(1);

  const ageOption = {
    title: { text: '客户年龄分布', left: 'center' },
    tooltip: { trigger: 'item' },
    legend: { bottom: 10 },
    series: [{
      name: '年龄分布',
      type: 'pie',
      radius: ['40%', '70%'],
      data: [
        { value: 35, name: '25-30岁', itemStyle: { color: '#1890ff' } },
        { value: 40, name: '31-35岁', itemStyle: { color: '#52c41a' } },
        { value: 15, name: '36-40岁', itemStyle: { color: '#faad14' } },
        { value: 7, name: '41-45岁', itemStyle: { color: '#f5222d' } },
        { value: 3, name: '45岁以上', itemStyle: { color: '#722ed1' } },
      ],
      label: {
        formatter: '{b}: {d}%',
      },
    }],
  };

  const occupationOption = {
    title: { text: '客户职业分布', left: 'center' },
    tooltip: { trigger: 'item' },
    series: [{
      name: '职业分布',
      type: 'pie',
      radius: '60%',
      data: [
        { value: 28, name: 'IT/互联网', itemStyle: { color: '#1890ff' } },
        { value: 18, name: '金融', itemStyle: { color: '#52c41a' } },
        { value: 15, name: '教育', itemStyle: { color: '#faad14' } },
        { value: 12, name: '医疗', itemStyle: { color: '#f5222d' } },
        { value: 10, name: '公务员', itemStyle: { color: '#722ed1' } },
        { value: 17, name: '其他', itemStyle: { color: '#13c2c2' } },
      ],
      label: {
        formatter: '{b}: {d}%',
      },
    }],
  };

  const incomeOption = {
    title: { text: '客户收入水平', left: 'center' },
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: ['5000以下', '5000-1万', '1-1.5万', '1.5-2万', '2万以上'],
    },
    yAxis: { type: 'value', name: '客户数量(人)' },
    series: [{
      name: '客户数量',
      type: 'bar',
      data: [15, 35, 45, 25, 12],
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

  const needOption = {
    title: { text: '购房需求类型', left: 'center' },
    tooltip: { trigger: 'item' },
    series: [{
      name: '需求类型',
      type: 'pie',
      radius: '60%',
      data: [
        { value: 45, name: '刚需', itemStyle: { color: '#1890ff' } },
        { value: 25, name: '改善性', itemStyle: { color: '#52c41a' } },
        { value: 15, name: '学区', itemStyle: { color: '#faad14' } },
        { value: 8, name: '投资', itemStyle: { color: '#f5222d' } },
        { value: 7, name: '其他', itemStyle: { color: '#722ed1' } },
      ],
      label: {
        formatter: '{b}: {d}%',
      },
    }],
  };

  return (
    <div>
      <h1 style={{ marginBottom: 24 }}>客群分析</h1>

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

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 16 }}>
        <Card title="客户年龄分布">
          <ReactECharts option={ageOption} style={{ height: 350 }} />
        </Card>
        <Card title="客户职业分布">
          <ReactECharts option={occupationOption} style={{ height: 350 }} />
        </Card>
        <Card title="客户收入水平">
          <ReactECharts option={incomeOption} style={{ height: 350 }} />
        </Card>
        <Card title="购房需求类型">
          <ReactECharts option={needOption} style={{ height: 350 }} />
        </Card>
      </div>

      <Card title="客群特征总结" style={{ marginTop: 16 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
          <Card size="small" headStyle={{ background: '#e6f7ff' }} title="主力客群">
            <p>年龄: 25-35岁</p>
            <p>职业: IT/金融/教育</p>
            <p>收入: 1-1.5万/月</p>
          </Card>
          <Card size="small" headStyle={{ background: '#f6ffed' }} title="核心需求">
            <p>类型: 刚需为主(45%)</p>
            <p>关注: 价格、交通</p>
            <p>户型: 90-120㎡</p>
          </Card>
          <Card size="small" headStyle={{ background: '#fffbe6' }} title="营销建议">
            <p>渠道: 线上推广</p>
            <p>活动: 优惠活动</p>
            <p>重点: 性价比突出</p>
          </Card>
        </div>
      </Card>
    </div>
  );
}

export default CustomerAnalysis;
