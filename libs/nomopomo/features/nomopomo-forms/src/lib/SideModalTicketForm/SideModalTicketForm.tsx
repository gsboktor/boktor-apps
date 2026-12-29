import { setTaskFormValues } from '@boktor-apps/nomopomo/data-access/store';
import { BoardComponent, ClockComponent } from '@boktor-apps/shared/ui/assets/svgs';
import { BaseNumericInput } from '@boktor-apps/shared/ui/fields';
import { useSetAtom } from 'jotai';
import { ChangeEvent, useCallback } from 'react';
import { BoardPicker } from './BoardPicker';
import { HelpPopover } from './HelpPopover';
import {
  BoardPickerRow,
  Break,
  DropdownContainer,
  FieldsContainer,
  NumericPickerContainer,
  TicketFormContainer,
} from './SideModalTicketForm.styles';
import { TaskDescriptionField, TaskNameField } from './TaskTextFields';

export const SideModalTicketForm = () => {
  const setTaskForm = useSetAtom(setTaskFormValues);

  const handleFormChange = useCallback(
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setTaskForm({ [e.target.name]: e.target.value === '' ? undefined : e.target.value });
    },
    [setTaskForm],
  );

  return (
    <TicketFormContainer>
      <FieldsContainer>
        <TaskNameField onChange={handleFormChange} />
        <TaskDescriptionField onChange={handleFormChange} />
        <Break />
        <BoardPickerRow>
          <BoardComponent width={24} height={24} />
          <DropdownContainer>
            <BoardPicker />
          </DropdownContainer>

          <NumericPickerContainer>
            <BaseNumericInput
              onInputChange={handleFormChange}
              placeholder="0"
              inputAttr={{ style: { fontWeight: 600, letterSpacing: -1, fontSize: 18 }, name: 'estimatedCycles' }}
              affixLeft={<ClockComponent width={24} height={24} />}
              inputContainerAttr={{
                style: { backgroundColor: '#ffffff45', padding: `6px 12px` },
              }}
            />
          </NumericPickerContainer>
          <HelpPopover text="Pick the kanban board you want this ticket to start in. And select the number of pomodoro cycles you estimate it will require to finish this task!" />
        </BoardPickerRow>
      </FieldsContainer>
    </TicketFormContainer>
  );
};
