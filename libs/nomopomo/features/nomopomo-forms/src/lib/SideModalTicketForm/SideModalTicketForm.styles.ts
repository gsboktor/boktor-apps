import styled from 'styled-components';

export const TicketFormContainer = styled.div`
  display: flex;
  width: 100%;
  height: fit-content;
  box-sizing: border-box;
  padding: 0px 24px;
  flex-direction: column;
`;

export const FieldsContainer = styled.div`
  display: flex;
  gap: 8px;
  flex-direction: inherit;
`;

export const Field = styled(FieldsContainer)`
  gap: 2px;
`;

export const HeaderRow = styled.div`
  display: flex;
  flex: 1;
  height: fit-content;
  padding: 0px 12px;
  box-sizing: inherit;
  justify-content: space-between;
  flex-direction: row;
  align-items: center;
`;

export const HeaderLabel = styled.p`
  display: inline;
  margin: 0;
  font-weight: 300;
  font-size: 16px;
`;

export const Tags = styled.div`
  display: inherit;
  flex-direction: row;
  padding: 4px 12px;
  gap: 2px;
  box-sizing: inherit;
  align-items: center;
  justify-content: flex-start;
`;

export const Break = styled.hr`
  border: none;
  outline: none;
  width: calc(100% - 64px);
  align-self: center;
  background-color: #ffffff41;
  height: 3px;
`;

export const BoardPickerRow = styled.div`
  display: inherit;
  flex-direction: row;
  width: 100%;
  padding: 0px 12px;
  box-sizing: border-box;
  align-items: center;
  gap: 12px;
`;

export const DropdownContainer = styled.div`
  display: flex;
  flex: 1;
`;

export const NumericPickerContainer = styled.div`
  width: 78px;
`;

export const HelpInnerContent = styled.p`
  color: white;
  display: flex;
  margin: 0px;
  flex-wrap: wrap;
  width: 164px;
  font-size: 12px;
  font-weight: 300;
`;
