import { taskFieldErrors } from '@boktor-apps/nomopomo/data-access/store';
import { AddIconComponent, CloseComponent } from '@boktor-apps/shared/ui/assets/svgs';
import { ChipCard } from '@boktor-apps/shared/ui/cards';
import { BaseFormField, BaseTextArea } from '@boktor-apps/shared/ui/fields';
import { useAtomValue } from 'jotai';
import { ChangeEvent } from 'react';
import styled from 'styled-components';
import { HelpPopover } from './HelpPopover';
import { Field, HeaderLabel, HeaderRow, Tags } from './SideModalTicketForm.styles';

const Closed = styled(CloseComponent)`
  display: flex;
  width: 12px;
  height: 12px;
  align-items: center;
  justify-content: center;
`;

const FieldHeader = ({ label, help }: { label: string; help: string }) => (
  <HeaderRow>
    <HeaderLabel>{label}</HeaderLabel>
    <HelpPopover text={help} />
  </HeaderRow>
);

type TaskTextFieldProps = {
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
};

export const TaskNameField = ({ onChange }: TaskTextFieldProps) => {
  const { name: error } = useAtomValue(taskFieldErrors);

  return (
    <Field>
      <FieldHeader label="Task name" help="Task names will help you uniquely identify your ticket!" />
      <BaseFormField
        validationMessage={error?.message}
        severity={error ? 'error' : undefined}
        inputAttr={{
          style: { backgroundColor: '#ffffff45' },
          name: 'name',
        }}
        onInputChange={onChange}
        placeholder="Enter a task name"
        placeholderColor="#2b2b2be6"
      />
    </Field>
  );
};

export const TaskDescriptionField = ({ onChange }: TaskTextFieldProps) => {
  const { desc: error } = useAtomValue(taskFieldErrors);

  return (
    <Field>
      <FieldHeader label="Task description" help="Add additional information about the scope of your ticket! Details help!" />
      <BaseTextArea
        validationMessage={error?.message}
        severity={error ? 'error' : undefined}
        textareaAttr={{
          style: { backgroundColor: '#ffffff45' },
          name: 'desc',
        }}
        onInputChange={onChange}
        placeholder="Enter a task description"
        placeholderColor="#2b2b2be6"
      />
      <Tags>
        <ChipCard
          key={0}
          Icon={<Closed />}
          label={'Chip tag'}
          actionButtonAttr={{ style: { padding: 4 } }}
          labelAttr={{ style: { fontSize: 10 } }}
          onActionClick={() => {
            console.log('noop');
          }}
        />
        <AddIconComponent width={24} height={24} />
      </Tags>
    </Field>
  );
};
