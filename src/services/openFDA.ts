const FDA_BASE_URL = 'https://api.fda.gov';

// API key type
type ApiKey = string | null;

// Basic response type
interface FDAResponse {
  meta: {
    disclaimer: string;
    terms: string;
    license: string;
    last_updated: string;
    results?: {
      total: number;
      skip: number;
      limit: number;
    };
  };
  results: any[];
}

interface OpenFDAResponse {
  // Define the expected response structure
  results: Array<{
    // Add expected fields
  }>;
}

export class OpenFDAService {
  private apiKey: ApiKey;

  constructor(apiKey: ApiKey = null) {
    this.apiKey = apiKey;
  }

  private buildUrl(endpoint: string, params: Record<string, string>): string {
    const url = new URL(`${FDA_BASE_URL}${endpoint}.json`);

    // Add API key if available
    if (this.apiKey) {
      url.searchParams.append('api_key', this.apiKey);
    }

    // Add other query parameters
    Object.entries(params).forEach(([key, value]) => {
      // Clean and encode search terms
      if (key === 'search') {
        // Basic cleanup of the search term
        const cleanValue = value
          .replace(/['"]+/g, '') // Remove existing quotes
          .replace(/[^\w\s()]/g, ' ') // Replace special chars with space
          .trim();
        url.searchParams.append(key, cleanValue);
      } else {
        url.searchParams.append(key, value);
      }
    });

    return url.toString();
  }

  async search<T extends FDAResponse>(
    endpoint: string,
    params: Record<string, string> = {},
    options: RequestInit = {}
  ): Promise<T> {
    try {
      const url = this.buildUrl(endpoint, params);
      const response = await fetch(url, options);

      const data = await response.json();

      // Handle API errors
      if (data.error) {
        if (data.error.code === 'NOT_FOUND' || data.error.message.includes('No matches found')) {
          return {
            meta: {
              disclaimer: '',
              terms: '',
              license: '',
              last_updated: '',
              results: {
                total: 0,
                skip: 0,
                limit: 0
              }
            },
            results: []
          } as unknown as T;
        }
        throw new Error(data.error.message);
      }

      if (!response.ok) {
        throw new Error(`FDA API Error: ${response.status} ${response.statusText}`);
      }

      return data;
    } catch (error) {
      console.error('OpenFDA API Error:', error);
      throw error;
    }
  }
}

// Example usage:
export const fdaApi = new OpenFDAService(process.env.NEXT_PUBLIC_FDA_API_KEY);

// Add some type-safe endpoint definitions
export const FDA_ENDPOINTS = {
  DRUG_LABEL: '/drug/label',
  DRUG_EVENT: '/drug/event',
  DRUG_ENFORCEMENT: '/drug/enforcement',
  DRUG_NDC: '/drug/ndc',
  DRUG_DRUGSFDA: '/drug/drugsfda',
  FOOD_EVENT: '/food/event',
  FOOD_ENFORCEMENT: '/food/enforcement',
  DEVICE_EVENT: '/device/event',
  DEVICE_ENFORCEMENT: '/device/enforcement',
  DEVICE_RECALL: '/device/recall',
} as const; 