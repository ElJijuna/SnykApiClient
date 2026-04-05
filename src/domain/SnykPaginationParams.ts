/**
 * Cursor-based pagination parameters shared by all Snyk REST API list endpoints.
 */
export interface SnykPaginationParams {
  /**
   * Return the next page starting after this cursor.
   * Use the value from `links.next` of the previous response.
   */
  starting_after?: string;
  /**
   * Return the previous page ending before this cursor.
   * Use the value from `links.prev` of the previous response.
   */
  ending_before?: string;
  /** Maximum number of results to return (max 100) */
  limit?: number;
}
