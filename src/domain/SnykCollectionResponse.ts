import type { SnykLinks } from './SnykLinks';
import type { SnykMeta } from './SnykMeta';
import type { SnykJsonApi } from './SnykJsonApi';

/**
 * Collection JSON:API response envelope.
 *
 * @template T - The resource type
 *
 * @example
 * ```typescript
 * const response: SnykCollectionResponse<SnykOrg> = await snyk.orgs();
 * const orgs = response.data;
 * const nextPage = response.links?.next;
 * ```
 */
export interface SnykCollectionResponse<T> {
  /** Array of primary resource data */
  data: T[];
  /** Pagination and navigation links */
  links?: SnykLinks;
  /** Collection metadata (e.g. total count) */
  meta?: SnykMeta;
  /** JSON:API version descriptor */
  jsonapi?: SnykJsonApi;
}
