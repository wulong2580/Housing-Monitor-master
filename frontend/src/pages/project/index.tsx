import { Routes, Route, Navigate } from 'react-router-dom';
import ProjectReputation from './ProjectReputation';
import CustomerAnalysis from './CustomerAnalysis';
import TransactionProsperity from './TransactionProsperity';
import ProjectPortrait from './ProjectPortrait';

export default function Project() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/project/reputation" replace />} />
      <Route path="/reputation" element={<ProjectReputation />} />
      <Route path="/customer-analysis" element={<CustomerAnalysis />} />
      <Route path="/transaction" element={<TransactionProsperity />} />
      <Route path="/portrait" element={<ProjectPortrait />} />
    </Routes>
  );
}
