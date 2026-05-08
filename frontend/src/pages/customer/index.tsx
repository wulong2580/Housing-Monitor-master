import { Routes, Route, Navigate } from 'react-router-dom';
import AgeDistribution from './AgeDistribution';
import PurchaseNeeds from './PurchaseNeeds';
import CustomerFocus from './CustomerFocus';
import CustomerDistribution from './CustomerDistribution';
import CustomerDetailTable from './CustomerDetailTable';

export default function Customer() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/customer/age-distribution" replace />} />
      <Route path="/age-distribution" element={<AgeDistribution />} />
      <Route path="/purchase-needs" element={<PurchaseNeeds />} />
      <Route path="/focus-points" element={<CustomerFocus />} />
      <Route path="/distribution" element={<CustomerDistribution />} />
      <Route path="/detail-table" element={<CustomerDetailTable />} />
    </Routes>
  );
}
