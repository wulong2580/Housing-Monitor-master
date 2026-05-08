import { Card, Row, Col } from 'antd';
import ReactECharts from 'echarts-for-react';

function PurchaseNeeds() {
  const needOption = {
    title: { text: '购房需求类型分布', left: 'center' },
    tooltip: { trigger: 'item' },
    legend: { bottom: 10 },
    series: [{
      name: '需求类型',
      type: 'pie',
      radius: ['30%', '70%'],
      data: [
        { value: 450, name: '刚需', itemStyle: { color: '#1890ff' } },
        { value: 250, name: '改善性', itemStyle: { color: '#52c41a' } },
        { value: 150, name: '学区', itemStyle: { color: '#faad14' } },
        { value: 80, name: '享受型', itemStyle: { color: '#f5222d' } },
        { value: 50, name: '投资型', itemStyle: { color: '#722ed1' } },
        { value: 20, name: '养老型', itemStyle: { color: '#13c2c2' } },
      ],
      label: {
        formatter: '{b}\n{c}人\n({d}%)',
      },
    }],
  };

  const ageNeedOption = {
    title: { text: '年龄×需求类型', left: 'center' },
    tooltip: { trigger: 'axis' },
    legend: { data: ['刚需', '改善性', '学区', '享受型', '投资型'], bottom: 5 },
    xAxis: {
      type: 'category',
      data: ['25-30岁', '31-35岁', '36-40岁', '41-45岁', '45岁以上'],
    },
    yAxis: { type: 'value', name: '客户数量' },
    series: [
      {
        name: '刚需',
        type: 'bar',
        stack: 'total',
        data: [200, 150, 70, 20, 10],
        itemStyle: { color: '#1890ff' },
      },
      {
        name: '改善性',
        type: 'bar',
        stack: 'total',
        data: [50, 100, 70, 20, 10],
        itemStyle: { color: '#52c41a' },
      },
      {
        name: '学区',
        type: 'bar',
        stack: 'total',
        data: [20, 60, 50, 15, 5],
        itemStyle: { color: '#faad14' },
      },
      {
        name: '享受型',
        type: 'bar',
        stack: 'total',
        data: [10, 30, 10, 25, 5],
        itemStyle: { color: '#f5222d' },
      },
      {
        name: '投资型',
        type: 'bar',
        stack: 'total',
        data: [0, 10, 0, 35, 5],
        itemStyle: { color: '#722ed1' },
      },
    ],
    grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
  };

  const budgetOption = {
    title: { text: '预算范围分布', left: 'center' },
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: ['50-80万', '80-120万', '120-180万', '180-250万', '250万以上'],
    },
    yAxis: { type: 'value', name: '客户数量' },
    series: [{
      name: '客户数量',
      type: 'bar',
      data: [150, 350, 300, 150, 50],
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

  return (
    <div>
      <h1 style={{ marginBottom: 24 }}>客户购房需求分析</h1>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="购房需求类型分布">
            <ReactECharts option={needOption} style={{ height: 400 }} />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="年龄×需求类型交叉分析">
            <ReactECharts option={ageNeedOption} style={{ height: 400 }} />
          </Card>
        </Col>
      </Row>

      <Card title="预算范围分布" style={{ marginTop: 16 }}>
        <ReactECharts option={budgetOption} style={{ height: 350 }} />
      </Card>

      <Card title="需求类型特征详解" style={{ marginTop: 16 }}>
        <Row gutter={[16, 16]}>
          <Col xs={12} sm={8} md={4}>
            <Card size="small" headStyle={{ background: '#e6f7ff' }} title="刚需">
              <p><strong>占比:</strong> 45%</p>
              <p><strong>特点:</strong> 首次置业</p>
              <p><strong>年龄:</strong> 25-35岁</p>
              <p><strong>预算:</strong> 80-120万</p>
            </Card>
          </Col>
          <Col xs={12} sm={8} md={4}>
            <Card size="small" headStyle={{ background: '#f6ffed' }} title="改善性">
              <p><strong>占比:</strong> 25%</p>
              <p><strong>特点:</strong> 升级换代</p>
              <p><strong>年龄:</strong> 30-40岁</p>
              <p><strong>预算:</strong> 120-200万</p>
            </Card>
          </Col>
          <Col xs={12} sm={8} md={4}>
            <Card size="small" headStyle={{ background: '#fffbe6' }} title="学区">
              <p><strong>占比:</strong> 15%</p>
              <p><strong>特点:</strong> 教育导向</p>
              <p><strong>年龄:</strong> 30-38岁</p>
              <p><strong>预算:</strong> 100-180万</p>
            </Card>
          </Col>
          <Col xs={12} sm={8} md={4}>
            <Card size="small" headStyle={{ background: '#fff1f0' }} title="享受型">
              <p><strong>占比:</strong> 8%</p>
              <p><strong>特点:</strong> 品质追求</p>
              <p><strong>年龄:</strong> 35-50岁</p>
              <p><strong>预算:</strong> 200万以上</p>
            </Card>
          </Col>
          <Col xs={12} sm={8} md={4}>
            <Card size="small" headStyle={{ background: '#f9f0ff' }} title="投资型">
              <p><strong>占比:</strong> 5%</p>
              <p><strong>特点:</strong> 投资增值</p>
              <p><strong>年龄:</strong> 40岁以上</p>
              <p><strong>预算:</strong> 150万以上</p>
            </Card>
          </Col>
          <Col xs={12} sm={8} md={4}>
            <Card size="small" headStyle={{ background: '#e6fffb' }} title="养老型">
              <p><strong>占比:</strong> 2%</p>
              <p><strong>特点:</strong> 养老需求</p>
              <p><strong>年龄:</strong> 55岁以上</p>
              <p><strong>预算:</strong> 80-150万</p>
            </Card>
          </Col>
        </Row>
      </Card>
    </div>
  );
}

export default PurchaseNeeds;
