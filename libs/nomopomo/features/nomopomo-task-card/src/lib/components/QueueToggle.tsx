import { Task } from '@boktor-apps/nomopomo/data-access/store';
import { AddBoardComponent, RemoveFromQueueComponent } from '@boktor-apps/shared/ui/assets/svgs';
import { Popover } from '@boktor-apps/shared/ui/pop-over';
import { AnimatePresence } from 'motion/react';
import { useToggleQueued } from '../hooks/useToggleQueued';
import { QueueIndicator, TaskIconAndLabel } from '../TaskCard.styles';
import { PopoverText } from './PopoverText';

export const QueueToggle = ({ task, theme }: { task: Task; theme?: string }) => {
  const toggleQueued = useToggleQueued(task);
  const backgroundColor = task.queued ? theme : '#a4a4a446';

  return (
    <div style={{ display: 'flex', flexDirection: 'row', gap: 4, alignItems: 'center' }}>
      <QueueIndicator initial={{ backgroundColor }} animate={{ backgroundColor }}>
        <p style={{ margin: 0, fontSize: 12 }}>{!task.queued ? 'Not queued' : 'Queued'}</p>
      </QueueIndicator>
      <TaskIconAndLabel style={{ cursor: 'pointer' }}>
        <Popover
          Icon={
            <AnimatePresence>
              {!task.queued ? <AddBoardComponent width={28} height={28} /> : <RemoveFromQueueComponent width={28} height={28} />}
            </AnimatePresence>
          }
          iconAttr={{ style: { display: 'flex' } }}
          onClick={toggleQueued}
          renderHorizontal="left"
          Content={<PopoverText text={task.queued ? 'Remove from queue' : 'Add to queue'} width={82} style={{ userSelect: 'none' }} />}
        ></Popover>
      </TaskIconAndLabel>
    </div>
  );
};
