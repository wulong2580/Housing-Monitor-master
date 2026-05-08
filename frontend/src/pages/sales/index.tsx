import { Routes, Route, Navigate } from 'react-router-dom';
import SalesQuantity from './SalesQuantity';
import SalesPrice from './SalesPrice';

export default function Sales() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/sales/quantity" replace />} />
      <Route path="/quantity" element={<SalesQuantity />} />
      <Route path="/price" element={<SalesPrice />} />
    </Routes>
  );
}
