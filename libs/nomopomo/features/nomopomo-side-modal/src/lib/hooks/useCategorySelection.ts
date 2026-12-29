import { setTaskFormValues } from '@boktor-apps/nomopomo/data-access/store';
import { useAtom } from 'jotai';
import { useCallback, useState } from 'react';
import { DEFAULTS } from '../components/consts';

/** Keeps the selected work categories, and saves them as the tags of the task form. */
export const useCategorySelection = () => {
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [{ tags = [] }, setTaskForm] = useAtom(setTaskFormValues);

  const toggleCategory = useCallback(
    (id: number) => {
      if (selectedIds.includes(id)) {
        setSelectedIds(selectedIds.filter((selectedId) => selectedId !== id));
        const removedIdx = tags.findIndex((tag) => tag.id === id);
        setTaskForm({ tags: tags.filter((_, idx) => idx !== removedIdx) });
        return;
      }

      setSelectedIds([...selectedIds, id]);
      const { mainColor, label, icon } = DEFAULTS.variant1[id - 1];
      setTaskForm({ tags: [...tags, { id, mainColor, label, icon }] });
    },
    [selectedIds, tags, setTaskForm],
  );

  return { selectedIds, toggleCategory };
};
