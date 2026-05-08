import { Card, Row, Col, Select, Space } from 'antd';
import ReactECharts from 'echarts-for-react';
import { useState, useEffect } from 'react';
import { getCommunities } from '@/services/api';

function PotentialIndex() {
  const [communities, setCommunities] = useState<any[]>([]);
  const [selectedCommunity, setSelectedCommunity] = useState<number>(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchCommunities = async () => {
      setLoading(true);
      try {
        const data = await getCommunities({ limit: 50 });
        setCommunities(data);
        if (data.length > 0) setSelectedCommunity(data[0].id);
      } catch (error) {
        console.error('Failed to fetch communities:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCommunities();
  }, []);

  const community = communities.find((c) => c.id === selectedCommunity);

  const radarOption = {
    title: { text: community?.name || '潜力指数分析', left: 'center' },
    tooltip: {},
    legend: { data: ['当前小区', '区域平均'], bottom: 10 },
    radar: {
      indicator: [
        { name: '地理位置', max: 100 },
        { name: '开发商口碑', max: 100 },
        { name: '小区质量', max: 100 },
        { name: '供需关系', max: 100 },
        { name: '人口结构', max: 100 },
        { name: '政策规划', max: 100 },
      ],
    },
    series: [{
      name: '潜力指数',
      type: 'radar',
      data: [
        {
          value: [
            community?.transport_score || 75,
            community?.education_score || 80,
            community?.medical_score || 78,
            community?.commercial_score || 72,
            85,
            88,
          ],
          name: '当前小区',
          areaStyle: { color: 'rgba(24, 144, 255, 0.3)' },
        },
        {
          value: [70, 75, 72, 68, 75, 80],
          name: '区域平均',
          areaStyle: { color: 'rgba(250, 173, 20, 0.3)' },
        },
      ],
    }],
  };

  const comparisonOption = {
    title: { text: '区域潜力对比', left: 'center' },
    tooltip: { trigger: 'axis' },
    legend: { data: ['潜力指数'], bottom: 10 },
    xAxis: {
      type: 'category',
      data: communities.slice(0, 10).map((c) => c.name),
    },
    yAxis: { type: 'value', name: '潜力指数', max: 100 },
    series: [{
      name: '潜力指数',
      type: 'bar',
      data: communities.slice(0, 10).map((c) => ({
        value: c.potential_score || 70,
        itemStyle: {
          color: (c.potential_score || 70) > 80 ? '#52c41a' : (c.potential_score || 70) > 70 ? '#1890ff' : '#faad14',
        },
      })),
      label: { show: true, position: 'top' },
    }],
    grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
  };

  return (
    <div>
      <h1 style={{ marginBottom: 24 }}>潜力指数分析</h1>

      <Card style={{ marginBottom: 16 }}>
        <Space>
          <span>选择小区:</span>
          <Select
            style={{ width: 300 }}
            value={selectedCommunity}
            onChange={setSelectedCommunity}
            loading={loading}
            showSearch
            optionFilterProp="children"
          >
            {communities.map((c) => (
              <Select.Option key={c.id} value={c.id}>
                {c.name}
              </Select.Option>
            ))}
          </Select>
        </Space>
      </Card>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="潜力指数雷达图">
            <ReactECharts option={radarOption} style={{ height: 400 }} />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="区域对比分析">
            <ReactECharts option={comparisonOption} style={{ height: 400 }} />
          </Card>
        </Col>
      </Row>

      <Card title="小区详细信息" style={{ marginTop: 16 }}>
        <Row gutter={[16, 16]}>
          <Col xs={12} sm={6}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 24, fontWeight: 'bold', color: '#1890ff' }}>
                {community?.potential_score || '-'}
              </div>
              <div style={{ color: '#999' }}>综合潜力指数</div>
            </div>
          </Col>
          <Col xs={12} sm={6}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 24, fontWeight: 'bold' }}>{community?.price_avg || '-'}元/㎡</div>
              <div style={{ color: '#999' }}>平均价格</div>
            </div>
          </Col>
          <Col xs={12} sm={6}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 24, fontWeight: 'bold' }}>{community?.build_year || '-'}</div>
              <div style={{ color: '#999' }}>建造年份</div>
            </div>
          </Col>
          <Col xs={12} sm={6}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 24, fontWeight: 'bold' }}>{community?.house_count || '-'}</div>
              <div style={{ color: '#999' }}>房屋总数</div>
            </div>
          </Col>
        </Row>
      </Card>
    </div>
  );
}

export default PotentialIndex;
