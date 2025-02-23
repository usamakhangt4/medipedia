import { LucideIcon } from 'lucide-react';
import { AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { AccordionContentSection } from '@/components/AccordionContentSection';

interface AccordionSectionProps {
  value: string;
  icon: LucideIcon;
  label: string;
  content: string | string[];
  type: 'warning' | 'dosage' | 'general';
}

export const AccordionSection = ({
  value,
  icon: Icon,
  label,
  content,
  type
}: AccordionSectionProps) => (
  <AccordionItem value={value} className="border rounded-lg overflow-hidden">
    <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-muted/50 transition-colors">
      <div className="flex items-center gap-2">
        <Icon className="h-4 w-4" />
        <span className="font-medium">{label}</span>
      </div>
    </AccordionTrigger>
    <AccordionContent className="border-t bg-muted/50">
      <div className="px-4 py-3">
        <AccordionContentSection
          text={Array.isArray(content) ? content.join(', ') : content}
          type={type}
        />
      </div>
    </AccordionContent>
  </AccordionItem>
); 