import { Task, timeTrackedTaskAtom } from '@boktor-apps/nomopomo/data-access/store';
import { AddBoardComponent, RemoveFromQueueComponent } from '@boktor-apps/shared/ui/assets/svgs';
import { Popover } from '@boktor-apps/shared/ui/pop-over';
import { useSetAtom } from 'jotai';
import styled from 'styled-components';
import { useToggleQueued } from '../hooks/useToggleQueued';
import { QueueIndicator, TaskIconAndLabel } from '../TaskCard.styles';
import { PopoverText } from './PopoverText';

export const TrackTaskButton = styled.button<{ $theme: string }>`
  border: none;
  outline: none;
  width: 175px;
  min-width: 125px;
  cursor: pointer;
  display: flex;
  padding: 10.25px 14px;
  box-sizing: border-box;
  background-color: ${({ $theme }) => $theme + `88`};
  transition: background-color ease-in-out 200ms;
  &:hover {
    background-color: ${({ $theme }) => $theme};
  }
  align-items: center;
  justify-content: center;
  border-radius: 24px;
`;

export const QueuedTaskActions = ({ task, theme }: { task: Task; theme: string }) => {
  const setTrackTaskCard = useSetAtom(timeTrackedTaskAtom);
  const toggleQueued = useToggleQueued(task);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        gap: 4,
        alignItems: 'center',
        position: 'absolute',
        bottom: 8,
        right: 8,
        width: 'calc(100% - 58px)',
        justifyContent: 'space-between',
      }}
    >
      <TrackTaskButton $theme={theme} onClick={() => setTrackTaskCard({ ...task })}>
        Start Tracking
      </TrackTaskButton>
      <div style={{ display: 'flex', flexDirection: 'row', gap: 4, justifyContent: 'center', alignItems: 'center' }}>
        <QueueIndicator initial={{ backgroundColor: '#d6d6d6d6' }} animate={{ backgroundColor: task.queued ? theme : '#a4a4a446' }}>
          <p style={{ margin: 0, fontSize: 12 }}>Queued</p>
        </QueueIndicator>
        <TaskIconAndLabel style={{ cursor: 'pointer' }}>
          <Popover
            Icon={!task.queued ? <AddBoardComponent width={28} height={28} /> : <RemoveFromQueueComponent width={28} height={28} />}
            iconAttr={{ style: { display: 'flex' } }}
            onClick={toggleQueued}
            renderHorizontal="left"
            Content={<PopoverText text="Remove from Task Queue" width={98} />}
          ></Popover>
        </TaskIconAndLabel>
      </div>
    </div>
  );
};
