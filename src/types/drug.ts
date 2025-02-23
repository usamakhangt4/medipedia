export interface OpenFDAFields {
  application_number: string[];
  brand_name: string[];
  generic_name: string[];
  manufacturer_name: string[];
  product_ndc: string[];
  product_type: string[];
  route: string[];
  substance_name: string[];
  rxcui?: string[];
  spl_id?: string[];
  package_ndc?: string[];
}

export interface DrugLabel {
  set_id: string;
  id: string;
  effective_time: string;
  version: string;
  openfda: Partial<OpenFDAFields>;
  indications_and_usage?: string[];
  warnings?: string[];
  description: string[];
  dosage_and_administration: string[];
  drug_interactions: string[];
  contraindications: string[];
  purpose: string[];
  active_ingredient: string[];
  inactive_ingredient: string[];
  storage_and_handling: string[];
  generic_name?: string[];
  manufacturer_name?: string[];
}

export interface DrugLabelResponse {
  meta: {
    disclaimer: string;
    terms: string;
    license: string;
    last_updated: string;
    results: {
      skip: number;
      limit: number;
      total: number;
    };
  };
  results: DrugLabel[];
} 