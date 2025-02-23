import { AlertCircle } from 'lucide-react';

interface ErrorStateProps {
  title: string;
  message: string;
  error?: string;
}

export const ErrorState = ({ title, message, error }: ErrorStateProps) => (
  <div className="mt-4 p-4 bg-destructive/10 border-l-4 border-destructive rounded-r-lg
                flex items-start gap-3 animate-in slide-in-from-top-2" role="alert">
    <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0 text-destructive" />
    <div>
      <p className="text-destructive font-medium">{title}</p>
      <p className="text-destructive/90 text-sm">{message}</p>
      {error && <p className="text-xs mt-1 opacity-75">Technical details: {error}</p>}
    </div>
  </div>
); 