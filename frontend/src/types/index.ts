// API Types
export interface Region {
  id: number;
  name: string;
  code?: string;
  level?: string;
  parent_id?: number;
  longitude?: number;
  latitude?: number;
  population?: number;
  gdp?: number;
  created_at: string;
  updated_at?: string;
}

export interface Community {
  id: number;
  name: string;
  region_id: number;
  address?: string;
  developer?: string;
  build_year?: number;
  building_count?: number;
  house_count?: number;
  area_min?: number;
  area_max?: number;
  price_avg?: number;
  potential_score?: number;
  longitude?: number;
  latitude?: number;
  facilities?: string;
  transport_score?: number;
  education_score?: number;
  medical_score?: number;
  commercial_score?: number;
  created_at: string;
  updated_at?: string;
}

export interface Enterprise {
  id: number;
  name: string;
  code?: string;
  region_id?: number;
  registered_capital?: number;
  employee_count?: number;
  establishment_date?: string;
  business_scope?: string;
  risk_level_b1?: number;
  risk_level_b2?: number;
  risk_level_b3?: number;
  overall_risk_level?: number;
  risk_control_strategy?: string;
  market_share?: number;
  intelligence_level?: number;
  construction_quality?: number;
  development_speed?: number;
  land_reserve?: number;
  customer_satisfaction?: number;
  created_at: string;
  updated_at?: string;
}

export interface Customer {
  id: number;
  name?: string;
  age?: number;
  gender?: string;
  phone?: string;
  region_id?: number;
  occupation?: string;
  income_level?: string;
  purchase_need_type?: string;
  focus_points?: string;
  budget_min?: number;
  budget_max?: number;
  created_at: string;
  updated_at?: string;
}

export interface MarketIndicator {
  id: number;
  region_id: number;
  record_date: string;
  supply_area?: number;
  supply_count?: number;
  demand_area?: number;
  demand_count?: number;
  supply_demand_ratio?: number;
  transaction_area?: number;
  transaction_count?: number;
  transaction_amount?: number;
  transaction_avg_price?: number;
  price_new?: number;
  price_secondhand?: number;
  price_change_rate?: number;
  loan_rate?: number;
  loan_amount?: number;
  land_supply_area?: number;
  land_transaction_price?: number;
  risk_index_k?: number;
  warning_level?: string;
  created_at: string;
}

export interface RiskAssessmentResponse {
  enterprise_id: number;
  enterprise_name: string;
  b1_score: number;
  b2_score: number;
  b3_score: number;
  overall_risk_level: number;
  risk_control_strategies: string[];
}

export interface PricePredictionResponse {
  region_id: number;
  region_name: string;
  property_type: string;
  historical_prices: number[];
  predicted_prices: number[];
  dates: string[];
  model_accuracy?: number;
}

export interface HotAreaResponse {
  region_id: number;
  region_name: string;
  heat_score: number;
  transaction_count: number;
  price_change_rate: number;
  supply_demand_ratio: number;
  longitude?: number;
  latitude?: number;
}

export interface SupplyDemandAnalysisResponse {
  region_id: number;
  region_name: string;
  start_date: string;
  end_date: string;
  supply_demand_ratios: Array<{
    date: string;
    ratio: number;
    supply: number;
    demand: number;
  }>;
  transaction_stats: Array<{
    date: string;
    count: number;
    area: number;
    amount: number;
    avg_price: number;
  }>;
  supply_stats: Array<{
    date: string;
    count: number;
    area: number;
  }>;
}

export interface MacroRiskResponse {
  region_id: number;
  k_index: number;
  warning_level: string;
  warning_signal: string;
  warning_color: string;
  suggested_policies: string[];
}
