import { motion } from 'motion/react';

export const DetailsDivider = () => {
  return (
    <motion.div
      initial={{
        height: '100%',
        position: 'absolute',
        width: 8,
        backgroundColor: 'white',
        left: -24,
        y: -100,
        filter: 'blur(16px)',
        opacity: 0,
        borderRadius: 2,
      }}
      animate={{ y: 0, filter: 'blur(0px)', opacity: 1 }}
      exit={{ y: -100, filter: 'blur(16px)', opacity: 0 }}
    />
  );
};
