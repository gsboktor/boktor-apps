import { setBoardFormValues } from '@boktor-apps/nomopomo/data-access/store';
import { ColorPickerComponent } from '@boktor-apps/shared/ui/assets/svgs';
import { Direction, useRenderDirection } from '@boktor-apps/shared/ui/hooks';
import { useSetAtom } from 'jotai';
import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useRef, useState } from 'react';
import styled, { css } from 'styled-components';

export const ColorPicker = styled(motion.div)<{ $dir?: Direction; $height?: number }>`
  position: absolute;
  width: max-content;
  height: fit-content;
  border-radius: 24px;
  background-color: #8787877c;
  backdrop-filter: blur(12px);
  padding: 8px;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: repeat(3, auto);
  row-gap: 6px;
  column-gap: 6px;
  align-items: center;
  overflow: visible;
  z-index: 10000;

  align-items: center;
  overflow: visible;
  z-index: 10000;

  ${({ $dir, $height = 0 }) => {
    if ($dir === Direction.UP)
      return css`
        bottom: 100%;
        left: 50%;
        transform: translateX(-50%);
        margin-bottom: 6px;
      `;
    return css`
      left: 50%;
      transform: translateX(-50%);
      top: ${$height + 6}px;
    `;
  }}
`;

const ColorPickerButton = styled.div`
  position: relative;
  display: flex;
  outline: none;
  border: none;
  width: 100%;
  align-items: center;
  background-color: transparent;
  justify-content: center;
`;

const ColorPickerButtonContent = styled.div`
  display: flex;
  flex-direction: row;
  gap: 4px;
  padding-right: 24px;
  align-items: center;
  justify-content: center;
  height: fit-content;
  width: 100%;
`;

const ColorSample = styled(motion.div)<{ $color: string }>`
  width: 36px;
  height: 36px;
  display: flex;
  border: none;
  bottom: 0;
  cursor: pointer;
  border-radius: 50%;
  background-color: ${({ $color }) => $color};
  filter: brightness(1.025);
`;
const defaultColors = [
  '#FFB5B5',
  '#FFD4B2',
  '#FFF4BD',
  '#C1E1C1',
  '#B5D8EB',
  '#FFCACC',
  '#CCE2CB',
  '#E6B8C2',
  '#B8D8BE',
  '#F7D1BA',
  '#A6CCE6',
  '#D1E6B8',
  '#B8C2E6',
  '#E6E6B8',
  '#D4B8E6',
];

export const BoardModalColorPicker = () => {
  const pickerRef = useRef<HTMLDivElement>(null);
  const { direction } = useRenderDirection(pickerRef);
  const [showPicker, setShowPicker] = useState<boolean>(false);
  const [previewColor, setPreviewColor] = useState<string>(() => defaultColors[0]);
  const setBoardValue = useSetAtom(setBoardFormValues);

  const handleColorPicked = useCallback(
    (color: string) => {
      setBoardValue({ boardTheme: color });
      setPreviewColor(color);
      setShowPicker(false);
    },
    [setBoardValue],
  );

  return (
    <ColorPickerButton>
      <AnimatePresence>
        {showPicker && (
          <ColorPicker
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseEnter={() => setShowPicker(true)}
            onMouseLeave={() => setShowPicker(false)}
            $dir={direction.current}
            $height={pickerRef.current?.getBoundingClientRect().height}
            whileHover={{
              padding: `16px`,
            }}
          >
            {defaultColors.map((color, index) => (
              <ColorSample
                role="button"
                layout
                key={color}
                $color={color}
                initial={{ height: 0 }}
                animate={{ height: 36, transition: { delay: (index + 1) * 0.05 } }}
                onClick={() => {
                  handleColorPicked(color);
                }}
                whileHover={{
                  margin: 6,
                  scale: 1.15,
                  backgroundColor: color,
                  boxShadow: `0px 0px 20px 2px #5b5b5b7b`,
                }}
              />
            ))}
          </ColorPicker>
        )}
      </AnimatePresence>
      <ColorPickerButtonContent>
        <ColorPickerComponent width={24} height={24} />
        <ColorSample
          layout
          $color={previewColor}
          ref={pickerRef}
          onMouseEnter={() => setShowPicker(true)}
          onMouseLeave={() => setShowPicker(false)}
        />
      </ColorPickerButtonContent>
    </ColorPickerButton>
  );
};
