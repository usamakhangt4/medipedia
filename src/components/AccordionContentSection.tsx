import { formatMedicalText, formatTextContent } from '@/lib/formatters/medicalText';

type ContentType = 'warning' | 'dosage' | 'general';

interface AccordionContentSectionProps {
  text: string;
  type: ContentType;
}

export const AccordionContentSection = ({ text, type }: AccordionContentSectionProps) => (
  <div className="text-sm leading-relaxed space-y-1">
    {type === 'warning' ? (
      formatMedicalText(text)
    ) : (
      formatTextContent(text)
    )}
  </div>
); 