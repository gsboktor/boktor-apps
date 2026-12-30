const toLinear = (channel: number): number => {
  const share = channel / 255;
  return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
};

/** Draws the color, because the browser can return it in a format such as `oklch`. */
const readLuminance = (color: string): number => {
  const context = document.createElement('canvas').getContext('2d');
  if (!context) throw new Error('This browser cannot draw a color.');
  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);
  const [red = 0, green = 0, blue = 0] = context.getImageData(0, 0, 1, 1).data;
  return 0.2126 * toLinear(red) + 0.7152 * toLinear(green) + 0.0722 * toLinear(blue);
};

/** The contrast of two solid colors, as WCAG defines it: from 1 to 21. */
export const contrastRatio = (first: string, second: string): number => {
  const [dark = 0, light = 0] = [readLuminance(first), readLuminance(second)].sort((a, b) => a - b);
  return (light + 0.05) / (dark + 0.05);
};
