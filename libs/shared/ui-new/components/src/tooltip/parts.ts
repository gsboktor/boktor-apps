import { Tooltip } from '@base-ui/react/tooltip';

export const { Provider, Root, Portal } = Tooltip;
export { TooltipContent as Content } from './TooltipContent';
export { TooltipPopup as Popup } from './TooltipPopup';
export { TooltipPositioner as Positioner } from './TooltipPositioner';
export { TooltipTrigger as Trigger } from './TooltipTrigger';
export type RootProps = Tooltip.Root.Props;
