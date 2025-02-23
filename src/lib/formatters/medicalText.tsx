import React from 'react';

const MEDICAL_PATTERNS = [
  {
    regex: /(warning|contraindication|overdose):\s*([\s\S]+?)(?=\n[A-Z][a-z]+:|$)/gi,
    replace: (match: string, label: string, content: string) =>
      `<div class="bg-red-50/30 p-3 rounded-lg border border-destructive/20 mb-4">
        <div class="flex items-center gap-2 text-destructive mb-2">
          <strong class="font-semibold">${label}</strong>
        </div>
        <div class="text-sm">${content.trim()}</div>
      </div>`,
  },
];

export const formatMedicalText = (text: string): React.JSX.Element[] => {
  // Apply regex patterns
  const processedText = MEDICAL_PATTERNS.reduce(
    (acc, {regex, replace}) => acc.replace(regex, replace),
    text
  );

  // Split into logical blocks
  const blocks = processedText.split(/\n(?=[A-Z][a-z]+:)/g);

  // Create safe HTML elements
  return blocks.map((block, index) => (
    <div
      key= {index}
      className = "mb-3 last:mb-0"
      dangerouslySetInnerHTML = {{__html: block}}
    />
  ));
};

export const formatTextContent = (text: string): React.JSX.Element[] => {
  return text.split('\n').map((line, lineIndex) => (
    <div key= {lineIndex} className = "text-sm text-muted-foreground mb-2" >
      • {line}
</div>
  ));
};


export const truncateText = (text: string, maxLength: number): string =>
  text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;

export const cleanActiveIngredient = (text?: string): string => {
  if (!text) return 'Not specified';
  return text
    .replace(/Active ingredients?/i, '')
    .split(/\s*\d+\s*mg/i)[0] // Improved extraction of ingredients
    .replace(/[()]/g, '')
    .trim();
};
