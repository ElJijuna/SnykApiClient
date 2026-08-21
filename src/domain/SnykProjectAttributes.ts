import type { SnykProjectBusinessCriticality } from './SnykProjectBusinessCriticality';
import type { SnykProjectEnvironment } from './SnykProjectEnvironment';
import type { SnykProjectLifecycle } from './SnykProjectLifecycle';
import type { SnykProjectStatus } from './SnykProjectStatus';
import type { SnykProjectTag } from './SnykProjectTag';

/**
 * Attributes of a Snyk project resource.
 */
export interface SnykProjectAttributes {
  /** Project display name */
  name: string;
  /** Project type (e.g. `'npm'`, `'maven'`, `'dockerfile'`) */
  type: string;
  /** Project status */
  status: SnykProjectStatus;
  /** Business criticality levels assigned to the project */
  business_criticality: SnykProjectBusinessCriticality[];
  /** Lifecycle stages assigned to the project */
  lifecycle: SnykProjectLifecycle[];
  /** Environment types assigned to the project */
  environment: SnykProjectEnvironment[];
  /** The SCM / integration origin (e.g. `'github'`, `'cli'`, `'api'`) */
  origin: string;
  /** ISO 8601 creation timestamp */
  created: string;
  /** Whether the project is read-only */
  read_only: boolean;
  /** Project settings returned by the current REST contract */
  settings?: Record<string, unknown>;
  /** Ecosystem-specific build arguments */
  build_args?: Record<string, unknown>;
  /** Branch or tag reference used when importing the project */
  target_reference?: string | null;
  /** Manifest file path within the target */
  target_file?: string | null;
  /** Target runtime, used by some .NET projects */
  target_runtime?: string | null;
  /** Tags applied to the project */
  tags?: SnykProjectTag[];
}
