// Remove unused MEDICAL_PATTERNS if not needed
// (Keep if used in formatMedicalText implementation) 

export const cleanActiveIngredient = (text?: string): string => {
  return text?.replace(/Active ingredients?/i, '').split(/\d+ mg/i)[0]?.trim() || 'Not specified';
};

export const truncateText = (text: string, maxLength: number): string => 
  text.length > maxLength ? `${text.substring(0, maxLength)}...` : text; 