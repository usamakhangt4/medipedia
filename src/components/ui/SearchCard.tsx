import { Search, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SearchCardProps {
  searchTerm: string;
  loading: boolean;
  onSearchChange: (value: string) => void;
  onSearchSubmit: () => void;
}

export const SearchCard = ({
  searchTerm,
  loading,
  onSearchChange,
  onSearchSubmit
}: SearchCardProps) => (
  <div className="rounded-xl border shadow-sm">
    <div className="p-6">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && onSearchSubmit()}
              className="w-full pl-9 pr-4 py-2 border rounded-md bg-background 
                       focus:outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground/60"
              placeholder="Search by drug name..."
              aria-label="Drug name search"
              disabled={loading}
              minLength={2}
              autoComplete="off"
              autoFocus
            />
          </div>
          <Button
            onClick={onSearchSubmit}
            aria-label="Perform drug search"
            aria-busy={loading}
          >
            {loading ? 'Searching...' : 'Search'}
          </Button>
        </div>

        <p className="text-sm text-muted-foreground flex items-center gap-2">
          <Info className="h-4 w-4" />
          Try searching by brand name (e.g., Panadol) or generic name (e.g., Paracetamol)
        </p>
      </div>
    </div>
  </div>
); 