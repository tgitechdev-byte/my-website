/**
 * Truncates text to a specified maximum length, adding an ellipsis if truncated.
 * @param {string} text - The text to truncate
 * @param {number} maxLength - The maximum length of the text
 * @returns {string} The truncated text
 */
function truncateText(text, maxLength) {
  if (typeof text !== 'string') {
    throw new TypeError('Text must be a string');
  }
  
  if (typeof maxLength !== 'number' || maxLength <= 0) {
    throw new TypeError('Max length must be a positive number');
  }
  
  if (text.length <= maxLength) {
    return text;
  }
  
  // Ensure we don't cut in the middle of a character
  const truncated = text.substring(0, maxLength - 3);
  return `${truncated}...`;
}

/**
 * Converts text to a URL-friendly slug.
 * @param {string} text - The text to convert to a slug
 * @returns {string} The URL-friendly slug
 */
function slugify(text) {
  if (typeof text !== 'string') {
    throw new TypeError('Text must be a string');
  }
  
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // Remove non-word characters
    .replace(/[\s_-]+/g, '-') // Replace spaces, underscores and multiple hyphens with single hyphen
    .replace(/^-+|-+$/g, ''); // Remove leading and trailing hyphens
}

module.exports = {
  truncateText,
  slugify
};