import { PageHeader } from '@boktor-apps/boktor-portfolio/ui/components';
import { AnimatePresence, motion } from 'motion/react';
import { useRef, useState } from 'react';
import { DownloadOverlay } from './components/DownloadOverlay';
import { ResumeDocument } from './components/ResumeDocument';
import { useResumeEntrance } from './hooks/useResumeEntrance';
import { useResumeSize } from './hooks/useResumeSize';
import { useTilt } from './hooks/useTilt';
import { openResume } from './openResume';

export const ResumePage = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [showBlurOverlay, setShowBlurOverlay] = useState<boolean>(false);

  const { isMobileSmall, width, height, headerHeight } = useResumeSize();
  const { tiltStyle, followMouse, resetTilt } = useTilt(containerRef);
  const { controls, isEntering, showInnerPage, startingPosition, enter } = useResumeEntrance({ width, height });

  const handleMouseLeave = () => {
    setShowBlurOverlay(false);
    resetTilt();
  };

  return (
    <>
      <PageHeader
        header="resume"
        subHeader="*as of april 2025"
        cta="Click to download"
        onClick={openResume}
        style={
          !isMobileSmall
            ? {
                position: 'absolute',
                display: 'flex',
                flexDirection: 'row',
                gap: 16,
                justifyContent: 'center',
                left: 64,
                top: headerHeight,
              }
            : { left: 0, right: 0, margin: 'auto', top: headerHeight }
        }
      />

      <motion.div
        ref={containerRef}
        initial={{
          filter: `blur(16px)`,
          opacity: 0,
          x: startingPosition.x,
          y: startingPosition.y,
          width: 64,
          height: 64,
          backgroundColor: '#008578',
          borderRadius: '50%',
        }}
        animate={{
          ...controls,
        }}
        onMouseOver={() => setShowBlurOverlay(true)}
        onMouseMove={followMouse}
        onMouseLeave={handleMouseLeave}
        style={{
          top: 64,
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          margin: 'auto',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          width: 'fit-content',
          height: 'fit-content',
          perspective: 1000,
          transformStyle: 'preserve-3d',
          ...tiltStyle,
        }}
      >
        <AnimatePresence>{showBlurOverlay && !isEntering.current && <DownloadOverlay onClick={openResume} />}</AnimatePresence>
        <ResumeDocument width={width} showPage={showInnerPage} onLoadSuccess={enter} />
      </motion.div>
    </>
  );
};
