import { Routes, Route, Navigate } from 'react-router-dom';
import PotentialIndex from './PotentialIndex';
import WarningAnalysis from './WarningAnalysis';
import PricePrediction from './PricePrediction';
import SupplyDemand from './SupplyDemand';
import HotAreas from './HotAreas';

export default function Monitoring() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/monitoring/potential" replace />} />
      <Route path="/potential" element={<PotentialIndex />} />
      <Route path="/warning" element={<WarningAnalysis />} />
      <Route path="/prediction" element={<PricePrediction />} />
      <Route path="/supply-demand" element={<SupplyDemand />} />
      <Route path="/hot-areas" element={<HotAreas />} />
    </Routes>
  );
}
