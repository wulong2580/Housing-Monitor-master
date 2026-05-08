import { Card, Select } from 'antd';
import ReactECharts from 'echarts-for-react';
import { useState, useEffect } from 'react';
import { getHotAreas } from '@/services/api';
import type { HotAreaResponse } from '@/types';

function HotAreas() {
  const [hotAreas, setHotAreas] = useState<HotAreaResponse[]>([]);
  const [regionId, setRegionId] = useState<number | undefined>();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchHotAreas = async () => {
      setLoading(true);
      try {
        const data = await getHotAreas({ region_id: regionId, limit: 20 });
        setHotAreas(data);
      } catch (error) {
        console.error('Failed to fetch hot areas:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchHotAreas();
  }, [regionId]);

  const heatmapOption = {
    title: {
      text: '威海市房地产热点区域热力图',
      left: 'center',
    },
    tooltip: {
      trigger: 'item',
      formatter: (params: any) => {
        if (params.data) {
          return `
            <div style="padding: 8px;">
              <strong>${params.data.name}</strong><br/>
              热度分数: ${params.data.value[2]}<br/>
              成交量: ${params.data.value[3]}套<br/>
              价格涨幅: ${(params.data.value[4] * 100).toFixed(2)}%
            </div>
          `;
        }
        return params.name;
      },
    },
    visualMap: {
      min: 0,
      max: hotAreas.length > 0 ? hotAreas[0].heat_score : 100,
      left: 'left',
      top: 'bottom',
      text: ['高', '低'],
      calculable: true,
      inRange: {
        color: ['#e0f3f8', '#abd9e9', '#74add1', '#4575b4', '#313695'],
      },
    },
    geo: {
      map: 'weihai',
      roam: true,
      label: { show: true, fontSize: 10 },
      itemStyle: {
        areaColor: '#f3f3f3',
        borderColor: '#999',
      },
      emphasis: {
        itemStyle: {
          areaColor: '#ffd700',
        },
      },
    },
    series: [{
      name: '热点区域',
      type: 'heatmap',
      coordinateSystem: 'geo',
      data: hotAreas.map((area) => [
        area.longitude || 122.1,
        area.latitude || 37.4,
        area.heat_score,
        area.transaction_count,
        area.price_change_rate,
        area.region_name,
      ]),
      pointSize: 20,
      blurSize: 35,
    }],
  };

  const listOption = {
    title: { text: '热点区域排行', left: 'center' },
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: hotAreas.map((a) => a.region_name),
      axisLabel: { rotate: 45 },
    },
    yAxis: { type: 'value', name: '热度分数' },
    series: [{
      name: '热度分数',
      type: 'bar',
      data: hotAreas.map((a) => ({
        value: a.heat_score,
        itemStyle: {
          color: a.heat_score > 80 ? '#f5222d' : a.heat_score > 60 ? '#faad14' : '#52c41a',
        },
      })),
      label: { show: true, position: 'top' },
    }],
    grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
  };

  return (
    <div>
      <h1 style={{ marginBottom: 24 }}>热点区域分析</h1>

      <Card style={{ marginBottom: 16 }}>
        <Select
          style={{ width: 200 }}
          placeholder="选择区域"
          allowClear
          onChange={(value) => setRegionId(value || undefined)}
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

      <Card>
        <ReactECharts option={listOption} style={{ height: 500 }} loading={loading} />
      </Card>

      <Card title="详细信息" style={{ marginTop: 16 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
          {hotAreas.map((area, index) => (
            <Card
              key={area.region_id}
              size="small"
              style={{
                background: index < 3 ? '#fff7e6' : '#fafafa',
                border: index < 3 ? '1px solid #ffd591' : '1px solid #f0f0f0',
              }}
            >
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 20, fontWeight: 'bold', color: index < 3 ? '#fa8c16' : '#666' }}>
                  #{index + 1}
                </div>
                <div style={{ fontSize: 14, fontWeight: 'bold', margin: '8px 0' }}>
                  {area.region_name}
                </div>
                <div style={{ fontSize: 12, color: '#999' }}>
                  热度: {area.heat_score.toFixed(1)}
                </div>
                <div style={{ fontSize: 12, color: '#999' }}>
                  成交: {area.transaction_count}套
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Card>
    </div>
  );
}

export default HotAreas;
