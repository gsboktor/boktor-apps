import { useMedia } from 'react-use';

const RESUME_HEIGHT_TO_WIDTH = 1.33;

const getWidth = (isMobile: boolean, isMobileSmall: boolean) => {
  if (isMobileSmall) return 265;
  if (isMobile) return 325;

  return 500;
};

export const useResumeSize = () => {
  const isMobile = useMedia('(width < 768px)');
  const isMobileSmall = useMedia('(width < 418px)');
  const isMobileHeight = useMedia('(height < 925px)');

  const width = getWidth(isMobile, isMobileSmall);

  return {
    isMobileSmall,
    width,
    height: Math.round(width * RESUME_HEIGHT_TO_WIDTH),
    headerHeight: isMobile && !isMobileHeight ? 128 : 48,
  };
};
