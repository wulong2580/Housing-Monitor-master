import { Routes, Route, Navigate } from 'react-router-dom';
import CompetitionReview from './CompetitionReview';
import CompetitorPrice from './CompetitorPrice';
import CompetitiveAnalysis from './CompetitiveAnalysis';

export default function Competition() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/competition/review" replace />} />
      <Route path="/review" element={<CompetitionReview />} />
      <Route path="/price" element={<CompetitorPrice />} />
      <Route path="/analysis" element={<CompetitiveAnalysis />} />
    </Routes>
  );
}
