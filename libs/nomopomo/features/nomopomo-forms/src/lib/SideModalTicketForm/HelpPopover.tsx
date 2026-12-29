import { HelpIconComponent } from '@boktor-apps/shared/ui/assets/svgs';
import { Popover } from '@boktor-apps/shared/ui/pop-over';
import { HelpInnerContent } from './SideModalTicketForm.styles';

export const HelpPopover = ({ text }: { text: string }) => (
  <Popover
    renderHorizontal="left"
    Icon={<HelpIconComponent width={24} height={24} />}
    Content={<HelpInnerContent>{text}</HelpInnerContent>}
  />
);
