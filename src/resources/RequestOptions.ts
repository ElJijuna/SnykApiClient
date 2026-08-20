/** Primitive value accepted by Snyk REST API query parameters. */
export type QueryPrimitive = string | number | boolean;

/**
 * Query parameter value. Arrays are serialized as repeated keys, as required
 * by the Snyk OpenAPI specification (`types=npm&types=maven`).
 */
export type QueryValue = QueryPrimitive | readonly QueryPrimitive[] | undefined;

/** Query parameters accepted by the request transport. */
export type QueryParams = Record<string, QueryValue>;

/** HTTP methods used by the supported Snyk REST endpoints. */
export type SnykHttpMethod = 'GET' | 'POST' | 'PATCH' | 'DELETE';

/** @internal */
export interface RequestOptions {
  method?: SnykHttpMethod;
  body?: unknown;
  responseType?: 'json' | 'text' | 'void';
  accept?: string;
}
