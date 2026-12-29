import { useCallback, useState } from 'react';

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
