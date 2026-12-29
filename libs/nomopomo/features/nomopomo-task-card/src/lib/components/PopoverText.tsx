import { CSSProperties } from 'react';

export const PopoverText = ({ text, width, style }: { text: string; width: number; style?: CSSProperties }) => (
  <p
    style={{
      margin: 0,
      fontSize: 9,
      letterSpacing: 1,
      color: 'white',
      display: 'flex',
      flexWrap: 'wrap',
      width,
      ...style,
    }}
  >
    {text}
  </p>
);
