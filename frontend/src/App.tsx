import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from 'antd';
import MainLayout from './components/MainLayout';
import Dashboard from './pages/Dashboard';
import MonitoringPages from './pages/monitoring';
import CustomerPages from './pages/customer';
import CompetitionPages from './pages/competition';
import ProjectPages from './pages/project';
import SalesPages from './pages/sales';

const { Content } = Layout;

function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Layout style={{ minHeight: '100vh' }}>
        <MainLayout />
        <Layout style={{ marginLeft: 240, backgroundColor: '#fff' }}>
          <Content style={{ padding: '24px', backgroundColor: '#fff' }}>
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/monitoring/*" element={<MonitoringPages />} />
              <Route path="/customer/*" element={<CustomerPages />} />
              <Route path="/competition/*" element={<CompetitionPages />} />
              <Route path="/project/*" element={<ProjectPages />} />
              <Route path="/sales/*" element={<SalesPages />} />
            </Routes>
          </Content>
        </Layout>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
