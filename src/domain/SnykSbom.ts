export type SnykSbomJsonFormat =
  | 'cyclonedx1.6+json'
  | 'cyclonedx1.5+json'
  | 'cyclonedx1.4+json'
  | 'spdx2.3+json';

export type SnykSbomXmlFormat =
  | 'cyclonedx1.6+xml'
  | 'cyclonedx1.5+xml'
  | 'cyclonedx1.4+xml';

export type SnykSbomFormat = SnykSbomJsonFormat | SnykSbomXmlFormat;

export interface SnykSbomParams {
  format?: SnykSbomFormat;
  exclude?: readonly 'licenses'[];
  go_module_level?: boolean;
}

/** SBOM JSON document (CycloneDX or SPDX). */
export type SnykSbomDocument = Record<string, unknown>;
