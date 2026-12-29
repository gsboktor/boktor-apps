import { Task } from '@boktor-apps/nomopomo/data-access/store';
import { ClockComponent, CompletedCyclesComponent } from '@boktor-apps/shared/ui/assets/svgs';
import { Popover } from '@boktor-apps/shared/ui/pop-over';
import { ReactNode } from 'react';
import { TaskIconAndLabel, TaskPreviewDetailsContainer } from '../TaskCard.styles';
import { PopoverText } from './PopoverText';
import { QueueToggle } from './QueueToggle';

const CycleCount = ({ Icon, label, children }: { Icon: ReactNode; label: string; children: ReactNode }) => (
  <TaskIconAndLabel>
    <Popover Icon={Icon} renderHorizontal="right" Content={<PopoverText text={label} width={90} />}></Popover>
    {children}
  </TaskIconAndLabel>
);

export const TaskPreviewDetails = ({ task, theme }: { task: Task; theme?: string }) => {
  return (
    <TaskPreviewDetailsContainer>
      <div style={{ display: 'flex', flexDirection: 'row', gap: 4 }}>
        <CycleCount Icon={<ClockComponent width={24} height={24} />} label="Estimated cycles">
          <p style={{ margin: 0, fontSize: 12, letterSpacing: 1, display: 'flex', flexWrap: 'wrap', textWrap: 'wrap' }}>
            {task.estimatedCycles}
          </p>
        </CycleCount>
        <CycleCount Icon={<CompletedCyclesComponent width={24} height={24} />} label="Complete cycles">
          <p style={{ margin: 0, fontSize: 12, letterSpacing: 1 }}>{task.completedCycles}</p>
        </CycleCount>
      </div>
      <QueueToggle task={task} theme={theme} />
    </TaskPreviewDetailsContainer>
  );
};
