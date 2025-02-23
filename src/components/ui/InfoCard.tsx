interface InfoCardProps {
  label: string;
  value: string;
}

export const InfoCard = ({ label, value }: InfoCardProps) => (
  <div className="rounded-lg border bg-muted/50 p-4">
    <p className="text-sm font-medium text-muted-foreground mb-1">{label}</p>
    <p className="text-sm text-foreground">{value}</p>
  </div>
); 