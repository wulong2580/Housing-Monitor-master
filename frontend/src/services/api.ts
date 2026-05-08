import axios from 'axios';
import type {
  Region,
  Community,
  Enterprise,
  RiskAssessmentResponse,
  PricePredictionResponse,
  HotAreaResponse,
  SupplyDemandAnalysisResponse,
  MacroRiskResponse,
  MarketIndicator,
} from '@/types';

const api = axios.create({
  baseURL: '/api/v1',
  timeout: 10000,
});

// Regions
export const getRegions = async () => {
  const response = await api.get<Region[]>('/regions/');
  return response.data;
};

export const getRegion = async (id: number) => {
  const response = await api.get<Region>(`/regions/${id}`);
  return response.data;
};

// Communities
export const getCommunities = async (params?: { region_id?: number; skip?: number; limit?: number }) => {
  const response = await api.get<Community[]>('/communities/', { params });
  return response.data;
};

export const getCommunity = async (id: number) => {
  const response = await api.get<Community>(`/communities/${id}`);
  return response.data;
};

// Monitoring
export const getHotAreas = async (params?: { region_id?: number; limit?: number }) => {
  const response = await api.get<HotAreaResponse[]>('/monitoring/hot-areas', { params });
  return response.data;
};

export const getSupplyDemandAnalysis = async (
  regionId: number,
  startDate?: string,
  endDate?: string
) => {
  const response = await api.get<SupplyDemandAnalysisResponse>(
    `/monitoring/supply-demand/${regionId}`,
    { params: { start_date: startDate, end_date: endDate } }
  );
  return response.data;
};

export const getMarketIndicators = async (regionId: number, months: number = 12) => {
  const response = await api.get<MarketIndicator[]>(
    `/monitoring/market-indicators/${regionId}`,
    { params: { months } }
  );
  return response.data;
};

export const getCommunityPotential = async (communityId: number) => {
  const response = await api.get(`/monitoring/potential-index/${communityId}`);
  return response.data;
};

// Risk Assessment
export const assessEnterpriseRisk = async (data: {
  enterprise_id: number;
  b1_scores: Record<string, number>;
  b2_scores: Record<string, number>;
  b3_scores: Record<string, number>;
}) => {
  const response = await api.post<RiskAssessmentResponse>('/risk/enterprise', data);
  return response.data;
};

export const assessMacroRisk = async (data: {
  region_id: number;
  q1: number;
  q2: number;
  q3: number;
  q4: number;
}) => {
  const response = await api.post<MacroRiskResponse>('/risk/macro', data);
  return response.data;
};

export const getWarningSummary = async (regionId: number) => {
  const response = await api.get(`/risk/warning-summary/${regionId}`);
  return response.data;
};

// Price Prediction
export const predictPrice = async (data: {
  region_id: number;
  property_type: string;
  prediction_months?: number;
}) => {
  const response = await api.post<PricePredictionResponse>('/prediction/price', data);
  return response.data;
};

export default api;
