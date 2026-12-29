import { type AnyFn, type CurryFn } from '@boktor-apps/shared/types/curry';
/**
 *
 * @param targetFn Function to curry
 * @param args Internal container for aggregating arguments in the execution context of this utility function.
 *
 * @template T A function with required arguements.
 * @returns A curried function of type `CurryFn<typeof targetFn>`
 */
export function toCurry<T extends AnyFn>(targetFn: T, args: unknown[] = []): CurryFn<T> {
  if (targetFn.length === args.length) return targetFn(...args);

  return <CurryFn<T>>((arg: any) => toCurry(targetFn, [...args, arg]));
}
