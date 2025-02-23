import {fdaApi, FDA_ENDPOINTS} from './openFDA';
import {DrugLabel, DrugLabelResponse} from '@/types/drug';

const DRUG_SEARCH_FIELDS = [
  'openfda.brand_name',
  'openfda.generic_name',
  'openfda.substance_name',
  'openfda.manufacturer_name',
  'purpose',
  'warnings',
  'dosage_and_administration'
].join(',');

export const drugService = {
  async searchDrugs(searchTerm: string, signal?: AbortSignal) {
    const searchStrategies = [
      {
        type: 'brand' as const,
        query: `openfda.brand_name:"${searchTerm}"`
      },
      {
        type: 'generic' as const,
        query: `openfda.generic_name:"${searchTerm}"`
      },
      {
        type: 'broad' as const,
        query: `(openfda.brand_name:"${searchTerm}" OR openfda.generic_name:"${searchTerm}" OR openfda.substance_name:"${searchTerm}")`
      }
    ];

    for (const strategy of searchStrategies) {
      try {
        const response = await fdaApi.search<DrugLabelResponse>(
          FDA_ENDPOINTS.DRUG_LABEL,
          {
            search: strategy.query,
            limit: '10',
            fields: DRUG_SEARCH_FIELDS
          },
          {signal}
        );

        if (response.results.length > 0) {
          return {
            type: strategy.type,
            results: response.results
          };
        }
      } catch (error: unknown) {
        if (error instanceof Error && error.name === 'AbortError') throw error;
        console.error(`Drug search (${strategy.type}) failed:`, error);
      }
    }

    return {type: 'no-results' as const, results: []};
  },

  prioritizeResults(results: DrugLabel[]): DrugLabel[] {
    return results
      .filter(drug => Object.keys(drug.openfda).length > 0)
      .sort((a, b) => {
        const aScore = this.calculateDrugScore(a);
        const bScore = this.calculateDrugScore(b);
        return bScore - aScore;
      });
  },

  calculateDrugScore(drug: DrugLabel): number {
    let score = 0;
    if (drug.openfda.brand_name?.length) score += 2;
    if (drug.openfda.generic_name?.length) score += 1;
    if (drug.dosage_and_administration?.length) score += 1;
    if (drug.warnings?.length) score += 0.5;
    return score;
  }
}; 