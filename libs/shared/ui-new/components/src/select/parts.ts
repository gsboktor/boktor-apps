import { Select } from '@base-ui/react/select';

export const { Root, Portal, Group } = Select;
export { SelectContent as Content } from './SelectContent';
export { SelectGroupLabel as GroupLabel } from './SelectGroupLabel';
export { SelectItem as Item } from './SelectItem';
export { SelectPopup as Popup } from './SelectPopup';
export { SelectPositioner as Positioner } from './SelectPositioner';
export { SelectSeparator as Separator } from './SelectSeparator';
export { SelectTrigger as Trigger } from './SelectTrigger';
export { SelectValue as Value } from './SelectValue';
export type RootProps<Value, Multiple extends boolean | undefined = false> = Select.Root.Props<Value, Multiple>;
