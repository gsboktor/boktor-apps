import { Select } from '@base-ui/react/select';
import { forwardRef } from 'react';
import { SelectPopup } from './SelectPopup';
import type { SelectPopupProps } from './SelectPopup';
import { SelectPositioner } from './SelectPositioner';
import type { SelectPositionerProps } from './SelectPositioner';

export type SelectContentProps = SelectPopupProps & Pick<SelectPositionerProps, 'side' | 'align'>;

/** The complete list with the default position. To animate or replace one part, use the single parts instead. */
export const SelectContent = forwardRef<HTMLDivElement, SelectContentProps>(function SelectContent({ side, align, ...props }, ref) {
  return (
    <Select.Portal>
      <SelectPositioner side={side} align={align}>
        <SelectPopup ref={ref} {...props} />
      </SelectPositioner>
    </Select.Portal>
  );
});
