import { Pill } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  message: string;
  examples: string[];
}

export const EmptyState = ({ title, message, examples }: EmptyStateProps) => (
  <div className="text-center py-16 bg-muted/10 rounded-lg border border-dashed">
    <Pill className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
    <h2 className="text-lg font-medium mb-2">{title}</h2>
    <p className="text-muted-foreground">{message}</p>
    <div className="mt-4 flex gap-2 justify-center text-sm">
      {examples.map((example, index) => (
        <button
          key={index}
          onClick={() => (window.location.search = `?q=${example}`)}
          className="text-primary hover:underline"
        >
          Try "{example}"
        </button>
      ))}
    </div>
  </div>
); 