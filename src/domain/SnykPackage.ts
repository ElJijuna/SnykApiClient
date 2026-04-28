import type { SnykPackageAttributes } from './SnykPackageAttributes';

/**
 * A Snyk package JSON:API resource object.
 */
export interface SnykPackage {
  /** Resource type — always `'package'` */
  type: 'package';
  /** Package identifier (derived from purl) */
  id: string;
  /** Package attributes */
  attributes: SnykPackageAttributes;
}
