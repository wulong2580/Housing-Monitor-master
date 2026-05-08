import { Card, Select, Row, Col, Tag, Progress, Descriptions } from 'antd';
import { EnvironmentOutlined, PhoneOutlined, BuildingOutlined } from '@ant-design/icons';
import { useState } from 'react';

function ProjectPortrait() {
  const [projectId, setProjectId] = useState(1);

  const projects: Record<number, any> = {
    1: {
      name: '万科·城市之光',
      location: '环翠区·文化中路',
      developer: '万科地产',
      price: '14200元/㎡',
      area: '89-143㎡',
      type: '高层、小高层',
      decorate: '精装',
      status: '在售',
      progress: 68,
      tags: ['地铁房', '学区房', '品牌开发商', '精装修'],
      features: {
        buildYear: '2022',
        buildingCount: 12,
        houseCount: 1568,
        greenRate: 35,
        parkingRate: 1.2,
        propertyCompany: '万科物业',
        propertyFee: '2.8元/㎡/月',
      },
      scores: {
        location: 92,
        traffic: 88,
        education: 90,
        medical: 75,
        commercial: 82,
        environment: 85,
      },
    },
    2: {
      name: '恒大·御景湾',
      location: '经区·青岛路',
      developer: '恒大地产',
      price: '12800元/㎡',
      area: '95-165㎡',
      type: '高层',
      decorate: '精装',
      status: '在售',
      progress: 55,
      tags: ['海景房', '大型社区', '园林景观'],
      features: {
        buildYear: '2021',
        buildingCount: 18,
        houseCount: 2200,
        greenRate: 40,
        parkingRate: 1.5,
        propertyCompany: '恒大物业',
        propertyFee: '2.5元/㎡/月',
      },
      scores: {
        location: 85,
        traffic: 78,
        education: 72,
        medical: 70,
        commercial: 75,
        environment: 88,
      },
    },
    3: {
      name: '碧桂园·天玺',
      location: '高区·文化西路',
      developer: '碧桂园',
      price: '13500元/㎡',
      area: '108-188㎡',
      type: '洋房、叠拼',
      decorate: '毛坯',
      status: '在售',
      progress: 45,
      tags: ['低密度', '改善型', '科技住宅'],
      features: {
        buildYear: '2023',
        buildingCount: 8,
        houseCount: 680,
        greenRate: 45,
        parkingRate: 1.8,
        propertyCompany: '碧桂园物业',
        propertyFee: '3.2元/㎡/月',
      },
      scores: {
        location: 80,
        traffic: 72,
        education: 78,
        medical: 68,
        commercial: 70,
        environment: 92,
      },
    },
  };

  const project = projects[projectId];

  return (
    <div>
      <h1 style={{ marginBottom: 24 }}>项目画像分析</h1>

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

      <Card>
        <Row gutter={[24, 24]}>
          <Col xs={24} lg={16}>
            <h2 style={{ marginBottom: 16 }}>{project.name}</h2>
            <div style={{ marginBottom: 16 }}>
              <EnvironmentOutlined /> {project.location}
            </div>
            <div style={{ marginBottom: 24 }}>
              {project.tags.map((tag: string) => (
                <Tag key={tag} color="blue" style={{ marginBottom: 8 }}>
                  {tag}
                </Tag>
              ))}
            </div>

            <Descriptions title="基本信息" bordered column={2}>
              <Descriptions.Item label="开发商">{project.developer}</Descriptions.Item>
              <Descriptions.Item label="参考均价">{project.price}</Descriptions.Item>
              <Descriptions.Item label="户型面积">{project.area}</Descriptions.Item>
              <Descriptions.Item label="产品类型">{project.type}</Descriptions.Item>
              <Descriptions.Item label="装修标准">{project.decorate}</Descriptions.Item>
              <Descriptions.Item label="销售状态">
                <span style={{ color: '#52c41a' }}>{project.status}</span>
              </Descriptions.Item>
            </Descriptions>

            <Descriptions title="项目指标" bordered column={3} style={{ marginTop: 16 }}>
              <Descriptions.Item label="建造年份">{project.features.buildYear}</Descriptions.Item>
              <Descriptions.Item label="楼栋数">{project.features.buildingCount}栋</Descriptions.Item>
              <Descriptions.Item label="总户数">{project.features.houseCount}户</Descriptions.Item>
              <Descriptions.Item label="绿化率">{project.features.greenRate}%</Descriptions.Item>
              <Descriptions.Item label="车位比">1:{project.features.parkingRate}</Descriptions.Item>
              <Descriptions.Item label="物业公司">{project.features.propertyCompany}</Descriptions.Item>
            </Descriptions>
          </Col>

          <Col xs={24} lg={8}>
            <Card title="销售进度" size="small" style={{ marginBottom: 16 }}>
              <Progress type="circle" percent={project.progress} size={150} />
              <p style={{ textAlign: 'center', marginTop: 16 }}>
                已售{project.progress}% / {project.features.houseCount}套
              </p>
            </Card>

            <Card title="综合评分" size="small">
              {Object.entries(project.scores).map(([key, value]) => (
                <div key={key} style={{ marginBottom: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span>{
                      key === 'location' ? '地理位置' :
                      key === 'traffic' ? '交通便利' :
                      key === 'education' ? '教育资源' :
                      key === 'medical' ? '医疗配套' :
                      key === 'commercial' ? '商业配套' : '环境品质'
                    }</span>
                    <span>{value}分</span>
                  </div>
                  <Progress percent={value} showInfo={false} size="small" />
                </div>
              ))}
            </Card>
          </Col>
        </Row>
      </Card>

      <Card title="项目优势分析" style={{ marginTop: 16 }}>
        <Row gutter={[16, 16]}>
          <Col xs={12} sm={6}>
            <Card size="small" headStyle={{ background: '#e6f7ff' }} title="地段价值">
              <p style={{ fontSize: 24, fontWeight: 'bold', color: '#1890ff' }}>
                {project.scores.location}
              </p>
              <p style={{ color: '#999', fontSize: 12 }}>地理位置优越</p>
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card size="small" headStyle={{ background: '#f6ffed' }} title="交通便利">
              <p style={{ fontSize: 24, fontWeight: 'bold', color: '#52c41a' }}>
                {project.scores.traffic}
              </p>
              <p style={{ color: '#999', fontSize: 12 }}>出行便捷度高</p>
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card size="small" headStyle={{ background: '#fffbe6' }} title="教育资源">
              <p style={{ fontSize: 24, fontWeight: 'bold', color: '#faad14' }}>
                {project.scores.education}
              </p>
              <p style={{ color: '#999', fontSize: 12 }}>学区优势明显</p>
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card size="small" headStyle={{ background: '#f9f0ff' }} title="环境品质">
              <p style={{ fontSize: 24, fontWeight: 'bold', color: '#722ed1' }}>
                {project.scores.environment}
              </p>
              <p style={{ color: '#999', fontSize: 12 }}>居住环境舒适</p>
            </Card>
          </Col>
        </Row>
      </Card>
    </div>
  );
}

export default ProjectPortrait;
