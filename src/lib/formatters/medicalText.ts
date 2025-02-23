// Remove unused MEDICAL_PATTERNS if not needed
// (Keep if used in formatMedicalText implementation) 

export const cleanActiveIngredient = (text?: string): string => {
  return text?.replace(/Active ingredients?/i, '').split(/\d+ mg/i)[0]?.trim() || 'Not specified';
};

export const truncateText = (text: string, maxLength: number): string =>
  text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;

export const formatMedicalText = (text: string): string => {
  if (!text) return '';

  // Remove HTML tags
  text = text.replace(/<[^>]*>/g, '');

  // Replace multiple spaces and newlines with a single space
  text = text.replace(/\s+/g, ' ');

  // Capitalize first letter of sentences
  text = text.replace(/(^\w|\.\s+\w)/g, letter => letter.toUpperCase());

  return text.trim();
};

export const formatTextContent = (text: string): string => {
  if (!text) return '';

  // Remove HTML tags
  text = text.replace(/<[^>]*>/g, '');

  // Replace multiple spaces and newlines with a single space
  text = text.replace(/\s+/g, ' ');

  return text.trim();
}; 