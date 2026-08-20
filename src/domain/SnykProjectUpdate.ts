import type { SnykProjectBusinessCriticality } from './SnykProjectBusinessCriticality';
import type { SnykProjectEnvironment } from './SnykProjectEnvironment';
import type { SnykProjectLifecycle } from './SnykProjectLifecycle';
import type { SnykProjectTag } from './SnykProjectTag';

export type SnykProjectTestFrequency = 'daily' | 'weekly' | 'never';

/** Mutable project fields accepted by the REST PATCH endpoint. */
export interface SnykProjectUpdateAttributes {
  business_criticality?: SnykProjectBusinessCriticality[];
  environment?: SnykProjectEnvironment[];
  lifecycle?: SnykProjectLifecycle[];
  tags?: SnykProjectTag[];
  test_frequency?: SnykProjectTestFrequency;
}

/**
 * Project update input. Snyk's JSON:API contract requires the owner
 * relationship to be present, including `null` when the project has no owner.
 */
export interface SnykProjectUpdate {
  attributes: SnykProjectUpdateAttributes;
  ownerId: string | null;
}

/** Query parameters supported while updating a project. */
export interface SnykProjectUpdateParams {
  expand?: readonly 'target'[];
}
