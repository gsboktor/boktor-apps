import { Bullet, Size, StyledText } from '@boktor-apps/boktor-portfolio/ui/components';
import { motion } from 'motion/react';

export const DownloadOverlay = ({ onClick }: { onClick: () => void }) => {
  return (
    <motion.div
      initial={{ backdropFilter: 'blur(0px)' }}
      animate={{ backdropFilter: 'blur(8px)', backgroundColor: '#00857891', transition: { duration: 1 } }}
      exit={{ backdropFilter: 'blur(0px)', backgroundColor: '#ffffff0', transition: { duration: 0.5 } }}
      onClick={onClick}
      style={{
        cursor: 'pointer',
        position: 'absolute',
        zIndex: 100000,
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <motion.div
        initial={{
          filter: 'blur(8px)',

          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          width: '100%',
        }}
        animate={{ filter: 'blur(0px)', transition: { duration: 0.5 } }}
        exit={{ filter: 'blur(8px)', transition: { duration: 0.5 } }}
      >
        <StyledText size={Size.REG}>download resume*</StyledText>
        <Bullet cta="*pdf only" />
      </motion.div>
    </motion.div>
  );
};
