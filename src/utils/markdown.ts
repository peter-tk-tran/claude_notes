export const extractTitle = (content: string): string => {
  const lines = content.split('\n');
  const firstLine = lines[0] || '';

  // Remove markdown heading syntax
  const title = firstLine.replace(/^#+\s*/, '').trim();

  return title || 'Untitled';
};

export const extractTags = (content: string): string[] => {
  const tagRegex = /#(\w+)/g;
  const tags = Array.from(content.matchAll(tagRegex), m => m[1]);
  return [...new Set(tags)]; // Remove duplicates
};

export const getPreview = (content: string, maxLength: number = 100): string => {
  return content
    .replace(/^#+\s*/gm, '') // Remove headings
    .replace(/[*_~`[\]]/g, '') // Remove markdown formatting
    .substring(0, maxLength);
};
