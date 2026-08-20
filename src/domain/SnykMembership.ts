import type { SnykResourceRef } from './SnykResourceRef';

export interface SnykMembershipAttributes {
  created_at: string;
}

export interface SnykOrgMembership {
  type: 'org_memberships';
  id: string;
  attributes: SnykMembershipAttributes;
  relationships: {
    org: { data: SnykResourceRef };
    role: { data: SnykResourceRef };
    user: { data: SnykResourceRef };
  };
}

export interface SnykGroupMembership {
  type: 'group_membership';
  id: string;
  attributes: SnykMembershipAttributes;
  relationships: {
    group: { data: SnykResourceRef };
    role: { data: SnykResourceRef };
    user: { data: SnykResourceRef };
  };
  meta?: {
    group_membership_count?: number;
  };
}
