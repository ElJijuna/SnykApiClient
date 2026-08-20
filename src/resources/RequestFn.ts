import type { QueryParams, RequestOptions } from './RequestOptions';

/** @internal */
export type RequestFn = <T>(
  path: string,
  params?: QueryParams,
  options?: RequestOptions,
) => Promise<T>;
