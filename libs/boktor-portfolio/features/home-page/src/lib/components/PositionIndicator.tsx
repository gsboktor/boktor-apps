import styled, { css } from 'styled-components';

export const PositionIndicatorContainer = styled.div<{
  status: boolean;
}>`
  border-radius: 50%;
  background-color: ${({ status }) => (status ? `var(--color-accent)` : `#b8b8b8e2`)};
  min-width: 4px;
  min-height: 4px;

  ${({ status }) =>
    status &&
    css`
      filter: contrast(175%) brightness(160%);
    `}
`;

export const PositionIndicator = ({ active = false }: { active?: boolean }) => {
  return <PositionIndicatorContainer status={active} />;
};
