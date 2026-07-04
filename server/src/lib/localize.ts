import { isLocale, type Locale } from '@cubic/shared';

export function parseLang(value: unknown): Locale | undefined {
  return typeof value === 'string' && isLocale(value) ? value : undefined;
}

/** Strips Mongoose's `_id`/`__v` from a `.lean()` result so responses match the shared DTO shape. */
export function stripMongoFields<T extends object>(doc: T): Omit<T, '_id' | '__v'> {
  const { _id, __v, ...rest } = doc as T & { _id?: unknown; __v?: unknown };
  return rest;
}
