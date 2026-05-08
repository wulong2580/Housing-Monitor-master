import { Card, Select } from 'antd';
import ReactECharts from 'echarts-for-react';
import { useState, useEffect } from 'react';
import { getSupplyDemandAnalysis } from '@/services/api';

function SupplyDemand() {
  const [data, setData] = useState<any>(null);
  const [regionId, setRegionId] = useState(2);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const result = await getSupplyDemandAnalysis(regionId);
        setData(result);
      } catch (error) {
        console.error('Failed to fetch supply-demand data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [regionId]);

  const ratioOption = {
    title: { text: '供需比走势', left: 'center' },
    tooltip: {
      trigger: 'axis',
      formatter: (params: any) => {
        if (params && params.length > 0) {
          const p = params[0];
          const item = data?.supply_demand_ratios[p.dataIndex];
          return `
            <div>${p.name}</div>
            <div>供需比: ${p.value}</div>
            ${item ? `<div>供应: ${item.supply}套</div><div>需求: ${item.demand}套</div>` : ''}
          `;
        }
        return '';
      },
    },
    xAxis: {
      type: 'category',
      data: data?.supply_demand_ratios.map((d: any) => d.date) || [],
    },
    yAxis: {
      type: 'value',
      name: '供需比',
    },
    markLine: {
      data: [
        { yAxis: 1, lineStyle: { color: '#52c41a', type: 'solid' }, label: { formatter: '平衡线' } },
      ],
    },
    series: [{
      name: '供需比',
      type: 'line',
      data: data?.supply_demand_ratios.map((d: any) => ({
        value: d.ratio,
        itemStyle: {
          color: d.ratio > 1.2 ? '#f5222d' : d.ratio < 0.8 ? '#1890ff' : '#52c41a',
        },
      })) || [],
      smooth: true,
      areaStyle: { opacity: 0.3 },
      markArea: {
        silent: true,
        data: [[{
          yAxis: 1,
          itemStyle: { color: 'rgba(82, 196, 26, 0.1)' },
          label: { position: 'inside', formatter: '供大于求' },
        }, {
          yAxis: 2,
        }]],
      },
    }],
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
  };

  const transactionOption = {
    title: { text: '成交统计', left: 'center' },
    tooltip: { trigger: 'axis' },
    legend: { data: ['成交套数', '成交均价'], bottom: 10 },
    xAxis: {
      type: 'category',
      data: data?.transaction_stats.map((d: any) => d.date) || [],
    },
    yAxis: [
      { type: 'value', name: '成交套数', position: 'left' },
      { type: 'value', name: '均价(元/㎡)', position: 'right' },
    ],
    series: [
      {
        name: '成交套数',
        type: 'bar',
        data: data?.transaction_stats.map((d: any) => d.count) || [],
        itemStyle: { color: '#1890ff' },
      },
      {
        name: '成交均价',
        type: 'line',
        yAxisIndex: 1,
        data: data?.transaction_stats.map((d: any) => d.avg_price) || [],
        itemStyle: { color: '#52c41a' },
        smooth: true,
      },
    ],
    grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
  };

  const supplyOption = {
    title: { text: '供应统计', left: 'center' },
    tooltip: { trigger: 'axis' },
    legend: { data: ['供应套数', '供应面积(万㎡)'], bottom: 10 },
    xAxis: {
      type: 'category',
      data: data?.supply_stats.map((d: any) => d.date) || [],
    },
    yAxis: [
      { type: 'value', name: '供应套数', position: 'left' },
      { type: 'value', name: '面积(万㎡)', position: 'right' },
    ],
    series: [
      {
        name: '供应套数',
        type: 'bar',
        data: data?.supply_stats.map((d: any) => d.count) || [],
        itemStyle: { color: '#faad14' },
      },
      {
        name: '供应面积(万㎡)',
        type: 'line',
        yAxisIndex: 1,
        data: data?.supply_stats.map((d: any) => (d.area / 10000).toFixed(2)) || [],
        itemStyle: { color: '#f5222d' },
        smooth: true,
      },
    ],
    grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
  };

  return (
    <div>
      <h1 style={{ marginBottom: 24 }}>供需分析</h1>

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

      <Card title="供需比走势" loading={loading} style={{ marginBottom: 16 }}>
        <ReactECharts option={ratioOption} style={{ height: 350 }} />
      </Card>

      <Card title="成交统计" loading={loading} style={{ marginBottom: 16 }}>
        <ReactECharts option={transactionOption} style={{ height: 350 }} />
      </Card>

      <Card title="供应统计" loading={loading}>
        <ReactECharts option={supplyOption} style={{ height: 350 }} />
      </Card>
    </div>
  );
}

export default SupplyDemand;
