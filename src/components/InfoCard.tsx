const InfoCard = ({label, value}: {label: string; value: string}) => (
  <div className="rounded-lg border bg-muted/50 p-4 hover:bg-muted/70 transition-colors">
    <dt className="text-xs uppercase tracking-wider text-muted-foreground mb-1">{label}</dt>
    <dd className="text-sm font-medium text-foreground">{value}</dd>
  </div>
);

export default InfoCard; 