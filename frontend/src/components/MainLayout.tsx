import { Layout, Menu } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  DashboardOutlined,
  MonitorOutlined,
  TeamOutlined,
  ProjectOutlined,
  UserOutlined,
  ShoppingCartOutlined,
} from '@ant-design/icons';

const { Sider } = Layout;

const menuItems = [
  { key: '/dashboard', icon: <DashboardOutlined />, label: '首页概览' },
  { key: '/monitoring', icon: <MonitorOutlined />, label: '监测模块', children: [
    { key: '/monitoring/potential', label: '潜力指数' },
    { key: '/monitoring/warning', label: '预警分析' },
    { key: '/monitoring/prediction', label: '房价预测' },
    { key: '/monitoring/supply-demand', label: '供需分析' },
    { key: '/monitoring/hot-areas', label: '热点区域' },
  ]},
  { key: '/competition', icon: <TeamOutlined />, label: '竞争模块', children: [
    { key: '/competition/review', label: '竞争复盘' },
    { key: '/competition/price', label: '竞品价格' },
    { key: '/competition/analysis', label: '竞争态势' },
  ]},
  { key: '/project', icon: <ProjectOutlined />, label: '项目模块', children: [
    { key: '/project/reputation', label: '项目口碑' },
    { key: '/project/customer-analysis', label: '客群分析' },
    { key: '/project/transaction', label: '交易景气' },
    { key: '/project/portrait', label: '项目画像' },
  ]},
  { key: '/customer', icon: <UserOutlined />, label: '客户模块', children: [
    { key: '/customer/age-distribution', label: '年龄分布' },
    { key: '/customer/purchase-needs', label: '购房需求' },
    { key: '/customer/focus-points', label: '客户关注点' },
    { key: '/customer/distribution', label: '群体分布' },
    { key: '/customer/detail-table', label: '客户细表' },
  ]},
  { key: '/sales', icon: <ShoppingCartOutlined />, label: '销售模块', children: [
    { key: '/sales/quantity', label: '销售数量' },
    { key: '/sales/price', label: '销售价格' },
  ]},
];

function MainLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleMenuClick = ({ key }: { key: string }) => {
    navigate(key);
  };

  const getSelectedKeys = () => {
    return [location.pathname];
  };

  const getOpenKeys = () => {
    const path = location.pathname.split('/')[1];
    return path ? [`/${path}`] : [];
  };

  return (
    <Sider
      width={240}
      theme="light"
      style={{
        overflow: 'auto',
        height: '100vh',
        position: 'fixed',
        left: 0,
        top: 0,
        bottom: 0,
        borderRight: '1px solid #f0f0f0',
      }}
    >
      <div style={{
        padding: '16px',
        textAlign: 'center',
        borderBottom: '1px solid #f0f0f0',
      }}>
        <h2 style={{ margin: 0, color: '#1890ff' }}>云房预警系统</h2>
        <p style={{ margin: '4px 0 0', fontSize: '12px', color: '#999' }}>
          基于AI的房地产智能监测
        </p>
      </div>
      <Menu
        mode="inline"
        selectedKeys={getSelectedKeys()}
        defaultOpenKeys={getOpenKeys()}
        items={menuItems}
        onClick={handleMenuClick}
        style={{ borderRight: 0 }}
      />
    </Sider>
  );
}

export default MainLayout;
