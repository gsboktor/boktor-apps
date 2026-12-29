import { SideModalTicketForm } from '@boktor-apps/nomopomo/features/nomopomo-forms';
import styled from 'styled-components';
import { CategoryPicker } from './CategoryPicker';

const ModalSubHeader = styled.p`
  display: flex;
  margin: 0px;
  width: 100%;
  height: fit-content;
  text-align: left;
  font-family: Inter;
  letter-spacing: -2px;
  font-weight: 300;
  font-size: 26px;
  color: #434343;
`;

const ModalBody = styled.div`
  display: flex;
  flex-grow: 1;
  gap: 16px;
  overflow: scroll;
  width: 100%;
  margin: 24px 0px;
  align-items: center;
  flex-direction: column;
`;

const ModalSection = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 16px;
`;

const StepHeader = ({ step, title }: { step: string; title: string }) => (
  <ModalSubHeader>
    {step}
    <b style={{ marginLeft: 6, letterSpacing: -1 }}>{` • ${title}`}</b>
  </ModalSubHeader>
);

export const SideModalBody = () => {
  return (
    <ModalBody>
      <ModalSection>
        <StepHeader step="Step 1" title="Pick work categories!" />
        <CategoryPicker />
      </ModalSection>
      <ModalSection>
        <StepHeader step="Step 2" title="Create your first ticket!" />
        <SideModalTicketForm />
      </ModalSection>
      <ModalSection>
        <StepHeader step="Step 3" title="Set a time and get going!" />
      </ModalSection>
    </ModalBody>
  );
};
