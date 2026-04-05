import type { SnykLinks } from './SnykLinks';
import type { SnykJsonApi } from './SnykJsonApi';

/**
 * Single-resource JSON:API response envelope.
 *
 * @template T - The resource type
 *
 * @example
 * ```typescript
 * const response: SnykResponse<SnykOrg> = await snyk.org('org-id');
 * const org = response.data;
 * ```
 */
export interface SnykResponse<T> {
  /** The primary resource data */
  data: T;
  /** Navigation links */
  links?: SnykLinks;
  /** JSON:API version descriptor */
  jsonapi?: SnykJsonApi;
}
