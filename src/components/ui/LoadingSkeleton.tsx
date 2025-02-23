interface LoadingSkeletonProps {
  count?: number;
  type?: 'drug-card' | 'default';
}

export const LoadingSkeleton = ({ count = 2, type = 'drug-card' }: LoadingSkeletonProps) => (
  <div className="space-y-4" role="status" aria-live="polite">
    {Array.from({ length: count }).map((_, i) => (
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
    <span className="sr-only">Loading medication information...</span>
  </div>
); 