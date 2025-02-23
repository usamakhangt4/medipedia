'use client'

import {useState, useCallback, useEffect, useRef} from 'react';
import {fdaApi, FDA_ENDPOINTS} from '../services/openFDA';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  AlertCircle,
  Search,
  Pill,
  Info,
  Clock,
  ShieldAlert,
  Syringe,
  FlaskConical,
  Boxes,
  Thermometer,
  HeartPulse,
  Stethoscope
} from 'lucide-react';
import {useDebouncedCallback} from 'use-debounce';
import React from 'react';
import {Button} from "@/components/ui/button";
import {DrugLabel, DrugLabelResponse} from '@/types/drug';
import {AccordionContentSection} from './AccordionContentSection';
import {cleanActiveIngredient, truncateText} from '@/lib/formatters/medicalText';

interface OpenFDAFields {
  application_number: string[];
  brand_name: string[];
  generic_name: string[];
  manufacturer_name: string[];
  product_ndc: string[];
  product_type: string[];
  route: string[];
  substance_name: string[];
}

const DrugSearch = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState<DrugLabel[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Add this ref to track initial mount
  const initialMount = useRef(true);

  const handleSearch = useCallback(async (abortSignal?: AbortSignal) => {
    if (!searchTerm.trim()) {
      setError('Please enter a drug name');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Try to find by brand name first (exact match)
      const brandQuery = `openfda.brand_name:"${searchTerm}"`;
      const brandResponse = await fdaApi.search<DrugLabelResponse>(
        FDA_ENDPOINTS.DRUG_LABEL,
        {search: brandQuery, limit: '10'},
        {signal: abortSignal}
      );

      if (brandResponse.results.length > 0) {
        // Filter out results with empty openfda
        const validResults = brandResponse.results.filter(drug =>
          Object.keys(drug.openfda).length > 0
        );
        if (validResults.length > 0) {
          setResults(validResults);
          return;
        }
      }

      // If no brand name match, try generic name
      const genericQuery = `openfda.generic_name:"${searchTerm}"`;
      const genericResponse = await fdaApi.search<DrugLabelResponse>(
        FDA_ENDPOINTS.DRUG_LABEL,
        {search: genericQuery, limit: '10'},
        {signal: abortSignal}
      );

      if (genericResponse.results.length > 0) {
        const validResults = genericResponse.results.filter(drug =>
          Object.keys(drug.openfda).length > 0
        );
        if (validResults.length > 0) {
          setResults(validResults);
          return;
        }
      }

      // If still no results, try a broader search
      const broadQuery = `(openfda.brand_name:"${searchTerm}" OR openfda.generic_name:"${searchTerm}" OR openfda.substance_name:"${searchTerm}")`;
      const broadResponse = await fdaApi.search<DrugLabelResponse>(
        FDA_ENDPOINTS.DRUG_LABEL,
        {search: broadQuery, limit: '10'},
        {signal: abortSignal}
      );

      if (broadResponse.results.length === 0) {
        setError(`No results found for "${searchTerm}". Please try a different drug name or check the spelling.`);
        setResults([]);
        return;
      }

      // Filter and sort results to prioritize those with openfda data
      const validResults = broadResponse.results
        .filter(drug => Object.keys(drug.openfda).length > 0)
        .sort((a, b) => {
          // Sort by whether they have brand_name and generic_name
          const aScore = (a.openfda.brand_name?.length || 0) + (a.openfda.generic_name?.length || 0);
          const bScore = (b.openfda.brand_name?.length || 0) + (b.openfda.generic_name?.length || 0);
          return bScore - aScore;
        });

      if (validResults.length > 0) {
        setResults(validResults);
      } else {
        setResults(broadResponse.results); // Fallback to all results if no valid ones found
      }

    } catch (err) {
      // Type guard for Error
      if (err instanceof Error && err.name === 'AbortError') return;
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch drug information. Please try again.';
      if (errorMessage.includes('Search not supported')) {
        setError('Please enter a valid drug name without special characters');
      } else {
        setError(errorMessage);
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [searchTerm]);

  // Use useCallback to memoize the debounced function
  const debouncedSearch = useDebouncedCallback(
    () => {
      handleSearch();
    },
    1000,
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    setSearchTerm(inputValue);
    // Call debouncedSearch with the input value directly
    if (inputValue.trim().length >= 2) {
      debouncedSearch();
    } else {
      // if input value is less than 2 characters, clear results
      setResults([]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const formatList = (items: string[] | undefined): string => {
    if (!items?.length) return 'Not available';
    return items[0];
  };

  const formatWithAI = useCallback(async (text: string) => {
    try {
      const response = await fetch('/api/format-medical-text', {
        method: 'POST',
        body: JSON.stringify({text})
      });
      return await response.json();
    } catch (error) {
      console.error('AI Formatting Error:', error);
      return text; // Fallback to original
    }
  }, []);


  return (
    <div className="max-w-4xl mx-auto">
      {/* Search Card */}
      <div className="rounded-xl border bg-card shadow-md hover:shadow-lg transition-shadow">
        <div className="p-8">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1 group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground/70 
                                 transition-colors group-focus-within:text-primary" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={handleInputChange}
                  onKeyDown={handleKeyDown}
                  className="w-full pl-11 pr-4 py-3 border-2 rounded-xl bg-background/50
                           focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20
                           placeholder:text-muted-foreground/60 transition-all"
                  placeholder="Search by drug name..."
                  aria-label="Drug name search"
                  disabled={loading}
                  minLength={2}
                  autoComplete="off"
                  autoFocus
                />
              </div>
              <Button
                onClick={() => handleSearch()}
                aria-label="Perform drug search"
                aria-busy={loading}
                className="min-w-[120px] h-12 rounded-xl text-base font-medium shadow-sm
                         hover:shadow-md transition-all"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 border-2 border-current border-r-transparent rounded-full animate-spin" />
                    Searching...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Search className="h-4 w-4" />
                    Search
                  </span>
                )}
              </Button>
            </div>

            <div className="flex items-center gap-3 px-1">
              <div className="flex items-center justify-center h-5 w-5 p-1 rounded-full bg-muted ring-1 ring-border">
                <Info className="h-3.5 w-3.5 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground">
                Try searching by brand name (e.g., <span className="text-primary font-medium">Panadol</span>) or
                generic name (e.g., <span className="text-primary font-medium">Paracetamol</span>)
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="py-6">
        {loading ? (
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <div key={i} className="rounded-xl border bg-card p-6 space-y-6 animate-pulse">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-muted"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-6 w-1/3 bg-muted rounded"></div>
                    <div className="h-4 w-1/4 bg-muted rounded"></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-4 bg-muted rounded"></div>
                  <div className="h-4 w-5/6 bg-muted rounded"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div role="region" aria-label="Drug search results">
            <ul className="space-y-8" role="list">
              {results.map((drug, index) => (
                <li
                  key={index}
                  className="rounded-xl border bg-card p-6 space-y-6 focus-within:ring-2 focus-within:ring-ring"
                  tabIndex={0}
                  role="article"
                  aria-label={`Drug information for ${drug.openfda.brand_name?.[0] || drug.openfda.generic_name?.[0]}`}
                >
                  {/* Drug Header */}
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 bg-primary/10 rounded-lg border border-primary/20">
                      <Pill className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground">
                        {drug.openfda.brand_name?.[0] || drug.openfda.generic_name?.[0]}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {drug.openfda.manufacturer_name?.[0] || drug.manufacturer_name?.[0] || 'Manufacturer not specified'}
                      </p>
                    </div>
                  </div>

                  {/* Info Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InfoCard
                      label="Generic Name"
                      value={drug.openfda.generic_name?.[0] ||
                        drug.generic_name?.[0] ||
                        (drug.active_ingredient?.[0]?.split(' ')[0]) ||
                        'Not available'}
                    />
                    {drug.openfda.route && (
                      <InfoCard
                        label="Administration"
                        value={drug.openfda.route[0]}
                      />
                    )}
                    {drug.openfda.substance_name && (
                      <InfoCard
                        label="Active Substances"
                        value={drug.openfda.substance_name.join(', ')}
                      />
                    )}
                  </div>

                  {/* Summary Section */}
                  <div className="mb-6 p-4 bg-muted/30 rounded-lg">
                    <h4 className="font-medium mb-2">Quick Summary</h4>
                    <ul className="space-y-1 text-sm">
                      <li>• {drug.purpose?.[0]?.replace('Purposes', '').split(/(?=[A-Z])/).slice(0, 2).join(', ') || 'Purpose not specified'}</li>
                      <li>• Active Ingredient: {cleanActiveIngredient(drug.active_ingredient?.[0])}</li>
                      {drug.warnings?.[0] && (
                        <li className="text-destructive">
                          • Important: {truncateText(drug.warnings[0], 80)}
                        </li>
                      )}
                    </ul>
                  </div>

                  {/* Accordion Section */}
                  <Accordion type="single" collapsible className="w-full space-y-2">
                    {drug.purpose && (
                      <AccordionItem
                        value="purpose"
                        className="border rounded-lg overflow-hidden"
                      >
                        <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-muted/50 transition-colors">
                          <div className="flex items-center gap-2">
                            <HeartPulse className="h-4 w-4" />
                            <span className="font-medium">Purpose</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="border-t bg-muted/50">
                          <div className="px-4 py-3">
                            <p className="text-sm text-muted-foreground">
                              {formatList(drug.purpose)}
                            </p>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    )}

                    {drug.indications_and_usage && (
                      <AccordionItem
                        value="uses"
                        className="border rounded-lg overflow-hidden"
                      >
                        <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-muted/50 transition-colors">
                          <div className="flex items-center gap-2">
                            <Stethoscope className="h-4 w-4" />
                            <span className="font-medium">Uses</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="border-t bg-muted/50">
                          <div className="px-4 py-3">
                            <p className="text-sm text-muted-foreground">
                              {formatList(drug.indications_and_usage)}
                            </p>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    )}

                    {drug.warnings && (
                      <AccordionItem
                        value="warnings"
                        className="border rounded-lg overflow-hidden"
                      >
                        <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-muted/50 transition-colors">
                          <div className="flex items-center gap-2">
                            <ShieldAlert className="h-4 w-4" />
                            <span className="font-medium">Warnings</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="border-t">
                          <div className="p-4">
                            <AccordionContentSection
                              text={drug.warnings[0] || ''}
                              type="warning"
                            />
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    )}

                    {drug.dosage_and_administration && (
                      <AccordionItem
                        value="dosage"
                        className="border rounded-lg overflow-hidden shadow-[0_1px_0_0] shadow-border"
                      >
                        <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-muted/50 transition-colors w-full">
                          <div className="flex items-center gap-2">
                            <Syringe className="h-4 w-4" />
                            <span className="font-medium">Dosage & Administration</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="border-t bg-muted/50">
                          <div className="px-4 py-3">
                            <AccordionContentSection
                              text={drug.dosage_and_administration[0]}
                              type="dosage"
                            />
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    )}

                    {drug.active_ingredient && (
                      <AccordionItem
                        value="ingredients"
                        className="border rounded-lg overflow-hidden"
                      >
                        <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-muted/50 transition-colors">
                          <div className="flex items-center gap-2">
                            <FlaskConical className="h-4 w-4" />
                            <span className="font-medium">Active Ingredients</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="border-t bg-muted/50">
                          <div className="px-4 py-3">
                            <AccordionContentSection
                              text={drug.active_ingredient[0]}
                              type="general"
                            />
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    )}

                    {drug.inactive_ingredient && (
                      <AccordionItem
                        value="inactive-ingredients"
                        className="border rounded-lg overflow-hidden"
                      >
                        <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-muted/50 transition-colors">
                          <div className="flex items-center gap-2">
                            <Boxes className="h-4 w-4" />
                            <span className="font-medium">Inactive Ingredients</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="border-t bg-muted/50">
                          <div className="px-4 py-3">
                            <AccordionContentSection
                              text={drug.inactive_ingredient.join(', ')}
                              type="general"
                            />
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    )}

                    {drug.storage_and_handling && (
                      <AccordionItem
                        value="storage"
                        className="border rounded-lg overflow-hidden shadow-[0_1px_0_0] shadow-border"
                      >
                        <AccordionTrigger
                          className="px-4 py-3 hover:no-underline hover:bg-muted/50 transition-colors w-full"
                        >
                          <div className="flex items-center gap-2">
                            <Thermometer className="h-4 w-4" />
                            <span className="font-medium">Storage & Handling</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="border-t bg-muted/50">
                          <div className="px-4 py-3">
                            <AccordionContentSection
                              text={drug.storage_and_handling.join(', ')}
                              type="general"
                            />
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    )}
                  </Accordion>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Empty State */}
        {!loading && results.length === 0 && !error && (
          <div className="text-center py-16 bg-muted/10 rounded-lg border border-dashed">
            <Pill className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-lg font-medium mb-2">No Results Yet</h2>
            <p className="text-muted-foreground">
              Try searching for a medication like "Panadol" or "Aspirin"
            </p>
            <div className="mt-4 flex gap-2 justify-center text-sm">
              <button onClick={() => setSearchTerm('panadol')} className="text-primary hover:underline">
                Try "Panadol"
              </button>
              <button onClick={() => setSearchTerm('aspirin')} className="text-primary hover:underline">
                Try "Aspirin"
              </button>
            </div>
          </div>
        )}

        {error && (
          <div className="mt-4 p-4 bg-destructive/10 border-l-4 border-destructive rounded-r-lg
                        flex items-start gap-3 animate-in slide-in-from-top-2" role="alert">
            <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0 text-destructive" />
            <div>
              <p className="text-destructive font-medium">Search Error</p>
              <p className="text-destructive/90 text-sm">{error}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Helper component for info cards
const InfoCard = ({label, value}: {label: string; value: string}) => (
  <div className="rounded-lg border bg-muted/50 p-4">
    <p className="text-sm font-medium text-muted-foreground mb-1">{label}</p>
    <p className="text-sm text-foreground">{value}</p>
  </div>
);

export default DrugSearch; 