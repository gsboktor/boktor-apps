import styled from 'styled-components';

const Label = styled.p`
  margin: 0;
  font-family: Inter;
  width: fit-content;
  font-weight: 500;
  font-size: 16px;
  color: #2b2b2be6;
  letter-spacing: -1px;
  text-overflow: ellipsis;
  overflow: hidden;
`;

const BoardCountHint = styled.div<{ $theme: string }>`
  align-items: center;
  justify-content: center;
  display: flex;
  background-color: ${({ $theme }) => $theme};
  width: fit-content;
  height: 24px;
  min-width: 24px;
  border-radius: 6px;
  padding: 2px;
`;

export const BoardTitle = ({ boardId, theme, taskCount }: { boardId: string; theme: string; taskCount: number }) => (
  <>
    <Label style={{ flex: 1 }}>{boardId}</Label>
    <BoardCountHint $theme={theme}>
      <Label style={{ fontSize: 16, overflow: 'visible' }}>{taskCount}</Label>
    </BoardCountHint>
  </>
);
