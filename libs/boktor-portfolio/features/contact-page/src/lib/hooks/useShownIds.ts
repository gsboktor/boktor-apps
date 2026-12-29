import { useCallback, useState } from 'react';

/** The ids to show, in the order in which they were added. */
export const useShownIds = () => {
  const [shownIds, setShownIds] = useState<Set<string>>(new Set<string>());

  const showId = useCallback((id: string) => {
    setShownIds((prev) => new Set(prev).add(id));
  }, []);

  const hideId = useCallback((id: string) => {
    setShownIds((prev) => {
      const newSet = new Set(prev);
      newSet.delete(id);
      return newSet;
    });
  }, []);

  return { shownIds, showId, hideId };
};
