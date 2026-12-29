import { motion } from 'motion/react';
import styled from 'styled-components';

export const PlaceholderCard = styled(motion.div)<{ $theme: string }>`
  position: sticky;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${({ $theme }) => $theme};
  opacity: 0.8;
  border-radius: 20px;
`;

export const AddTaskToBoardContainer = styled(motion.div)`
  border-radius: 12px;
  background-color: #75757519;
  backdrop-filter: blur(12px);
  cursor: pointer;
  position: absolute;
  bottom: 10.5%;
  width: 80%;
  height: fit-content;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  padding: 4px 12px;
  gap: 4px;
  z-index: ${Number.MAX_SAFE_INTEGER};
  box-sizing: border-box;
  user-select: none;
  > #test-id {
    color: #3d3d3d;
  }
  > p {
    color: #3d3d3d;
  }
  &:hover {
    > #test-id {
      color: #000000;
    }
    > p {
      color: #000000;
    }
  }
`;
