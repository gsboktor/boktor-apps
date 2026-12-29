import { boardOperations, setTaskFormValues } from '@boktor-apps/nomopomo/data-access/store';
import { AnimatedSelectionCard } from '@boktor-apps/nomopomo/ui/cards';
import { ArrowSideComponent } from '@boktor-apps/shared/ui/assets/svgs';
import { Dropdown } from '@boktor-apps/shared/ui/dropdowns';
import { useAtomValue, useSetAtom } from 'jotai';
import { useMemo, useState } from 'react';

type BoardOption = { id: number; label: string; boardTheme?: string };

/** Selects the board of the new task. A second click on a board clears the selection here, but not in the form. */
export const BoardPicker = () => {
  const [open, setOpen] = useState<boolean>(false);
  const [selected, setSelected] = useState<BoardOption>();
  const { getAllBoards, getBoardConfigByKey } = useAtomValue(boardOperations);
  const setTaskForm = useSetAtom(setTaskFormValues);

  const options = useMemo(
    () =>
      Object.keys(getAllBoards()).map(
        (boardKey, idx): BoardOption => ({
          id: idx,
          label: boardKey,
          boardTheme: getBoardConfigByKey(boardKey)?.theme,
        }),
      ),
    [getAllBoards, getBoardConfigByKey],
  );

  const handleOptionSelect = (option: BoardOption) => {
    if (selected?.id === option.id) {
      setSelected(undefined);
      return;
    }
    setSelected(option);
    setTaskForm({ parentBoardKey: option.label });
  };

  return (
    <Dropdown
      items={options}
      length={options.length}
      placeholder={selected?.label ?? 'Select a board'}
      onClose={() => setOpen(false)}
      onOpen={() => setOpen(true)}
      Icon={<ArrowSideComponent width={24} height={24} />}
      open={open}
      onOptionSelect={handleOptionSelect}
      render={(item, idx, onSelect) => (
        <AnimatedSelectionCard
          selectionCardAttr={{ style: { padding: 6, gap: 8 } }}
          labelAttr={{ style: { fontSize: 14, textAlign: 'start', fontWeight: 400, letterSpacing: -1 } }}
          toggleContainerAttr={{ style: { transform: `scale(0.6)` } }}
          cardColor={item.boardTheme}
          delay={0.15 * idx}
          key={idx}
          label={item.label}
          toggled={selected?.id === item.id}
          onSelection={() => onSelect(item)}
        />
      )}
    />
  );
};
