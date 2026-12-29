import { DropCardComponent } from '@boktor-apps/shared/ui/assets/svgs';
import { RefObject } from 'react';
import { PlaceholderCard } from '../KanbanBoard.styles';

/** Shows where the dragged task will go. It has the height of the dragged card. */
export const DropPlaceholder = ({ theme, overlayRef }: { theme: string; overlayRef?: RefObject<HTMLDivElement> }) => (
  <PlaceholderCard
    $theme={theme}
    initial={{ height: 0, opacity: 0 }}
    exit={{ height: 0, display: 'none', opacity: 0 }}
    animate={{ height: overlayRef?.current?.getBoundingClientRect().height, opacity: 1 }}
    transition={{ duration: 0.2 }}
  >
    <DropCardComponent width={48} height={48} />
  </PlaceholderCard>
);
