/**
 * Handles Bearer token authentication for Snyk REST API requests.
 *
 * @example
 * ```typescript
 * const security = new Security('https://api.snyk.io', 'my-api-token');
 *
 * const headers = security.getHeaders();
 * // {
 * //   Authorization: 'token my-api-token',
 * //   'Content-Type': 'application/vnd.api+json',
 * //   Accept: 'application/vnd.api+json',
 * // }
 * ```
 */
export class Security {
  private readonly apiUrl: string;
  private readonly authorizationHeader: string;

  /**
   * Creates a new Security instance.
   *
   * @param apiUrl - The base URL of the Snyk API (e.g. `'https://api.snyk.io'`).
   *   Must be a valid URL; throws if it cannot be parsed.
   * @param token - The Snyk API token
   *
   * @throws {TypeError} If `apiUrl` is not a valid URL
   */
  constructor(apiUrl: string, token: string) {
    if (!URL.canParse(apiUrl)) {
      throw new TypeError(`Invalid apiUrl: "${apiUrl}" is not a valid URL`);
    }

    this.apiUrl = apiUrl.replace(/\/$/, '');
    this.authorizationHeader = `token ${token}`;
  }

  /**
   * Returns the base URL of the Snyk API, without a trailing slash.
   */
  getApiUrl(): string {
    return this.apiUrl;
  }

  /**
   * Returns the value of the `Authorization` header.
   *
   * @returns Authorization header in the format `token <api_token>`
   */
  getAuthorizationHeader(): string {
    return this.authorizationHeader;
  }

  /**
   * Returns the full set of HTTP headers required for authenticated Snyk API requests.
   *
   * @returns An object containing `Authorization`, `Content-Type`, and `Accept` headers
   */
  getHeaders(accept = 'application/vnd.api+json'): Record<string, string> {
    return {
      Authorization: this.authorizationHeader,
      'Content-Type': 'application/vnd.api+json',
      Accept: accept,
    };
  }
}
