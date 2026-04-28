/**
 * Environment classification of a Snyk project.
 */
export type SnykProjectEnvironment =
  | 'frontend'
  | 'backend'
  | 'internal'
  | 'external'
  | 'mobile'
  | 'saas'
  | 'onprem'
  | 'hosted'
  | 'distributed';
