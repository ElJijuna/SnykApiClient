/** Query parameters for retrieving one project. */
export interface SnykProjectParams {
  expand?: readonly 'target'[];
  'meta.latest_issue_counts'?: boolean;
  'meta.latest_dependency_total'?: boolean;
}
