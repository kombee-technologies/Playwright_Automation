/**
 * Helper to pause execution for a specific duration (use sparingly)
 * @param {number} ms 
 */
export const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Returns a formatted date string
 * @param {Date} date 
 * @returns {string} YYYY-MM-DD
 */
export function formatDate(date = new Date()) {
    return date.toISOString().split('T')[0];
}
