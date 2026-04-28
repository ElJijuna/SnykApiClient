/**
 * Attributes of a Snyk package resource.
 */
export interface SnykPackageAttributes {
  /** Package name */
  name: string;
  /** Package URL (purl) identifying the package (e.g. `'pkg:npm/lodash@4.17.21'`) */
  purl: string;
  /** Package version */
  version?: string;
}
