import { createJSONStorage } from 'jotai/utils';

export type ParseSaved<T> = (saved: unknown, initialValue: T) => T;

/** Keeps values as JSON in localStorage. `parse` gives each saved value a valid type before an atom uses it. */
export const storage = <T>(parse: ParseSaved<T>) => {
  const { getItem, setItem, removeItem, subscribe } = createJSONStorage<unknown>(() => localStorage);
  let last: { saved: unknown; value: T } | undefined;

  const read = (saved: unknown, initialValue: T) => {
    if (saved === initialValue) return initialValue;
    if (!last || last.saved !== saved) last = { saved, value: parse(saved, initialValue) };
    return last.value;
  };

  return {
    getItem: (key: string, initialValue: T) => read(getItem(key, initialValue), initialValue),
    setItem,
    removeItem,
    subscribe:
      subscribe &&
      ((key: string, callback: (value: T) => void, initialValue: T) =>
        subscribe(key, (saved) => callback(read(saved, initialValue)), initialValue)),
  };
};
