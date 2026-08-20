/**
 * Thrown when the Snyk REST API returns a non-2xx response.
 *
 * @example
 * ```typescript
 * import { SnykApiError } from 'snyk-api-client';
 *
 * try {
 *   await snyk.org('nonexistent-id');
 * } catch (err) {
 *   if (err instanceof SnykApiError) {
 *     console.log(err.status);     // 404
 *     console.log(err.statusText); // 'Not Found'
 *     console.log(err.message);    // 'Snyk API error: 404 Not Found'
 *   }
 * }
 * ```
 */
export class SnykApiError extends Error {
  /** HTTP status code (e.g. `404`, `401`, `403`) */
  readonly status: number;
  /** HTTP status text (e.g. `'Not Found'`, `'Unauthorized'`) */
  readonly statusText: string;
  /** Parsed JSON:API error response, when one was returned */
  readonly body?: unknown;

  constructor(status: number, statusText: string, body?: unknown) {
    super(`Snyk API error: ${status} ${statusText}`);
    this.name = 'SnykApiError';
    this.status = status;
    this.statusText = statusText;
    this.body = body;
  }
}
