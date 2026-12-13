import styled, { css } from 'styled-components';

export const InnerBlock = styled.div`
  display: inherit;
  flex-direction: inherit;
  gap: 30px;
`;

export const RowBlock = styled.div<{ $diminish?: boolean }>`
  position: relative;
  display: inherit;
  flex-direction: row;
  align-items: center;
  gap: 12px;
  ${(props) =>
    !!props.$diminish &&
    css`
      opacity: 0.85;
    `}
`;
