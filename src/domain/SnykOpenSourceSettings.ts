/** Open Source reachability analysis settings. */
export interface SnykOpenSourceSettingsAttributes {
  reachability?: {
    enabled?: boolean;
  };
}

/** Snyk Open Source organization settings resource. */
export interface SnykOpenSourceSettings {
  type: 'opensource_settings';
  id: string;
  attributes: SnykOpenSourceSettingsAttributes;
}
