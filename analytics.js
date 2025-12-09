/**
 * Vercel Web Analytics initialization
 * This module initializes Vercel Web Analytics on the client side
 */

import { inject } from '@vercel/analytics';

/**
 * Initialize Vercel Web Analytics
 * This must run on the client side and is called when the page loads
 */
export function initializeAnalytics() {
  try {
    inject();
  } catch (error) {
    console.warn('Failed to initialize Vercel Web Analytics:', error);
  }
}
