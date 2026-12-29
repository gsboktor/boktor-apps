import { motion } from 'framer-motion';
import { FormDivider } from './FormDivider';
import { GoogleSignInButton } from './GoogleSignInButton';
import { containerVariants, itemVariants } from './variants';

export const AuthOptions = ({ onCreateAccount }: { onCreateAccount: () => void }) => {
  return (
    <motion.div
      id="auth-options"
      className="space-y-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      layout
    >
      <motion.button
        id="create-account-option-button"
        type="button"
        onClick={onCreateAccount}
        className="w-full py-3 px-4 rounded-md font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
        variants={itemVariants}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        layout
      >
        Create Account
      </motion.button>

      <motion.div variants={itemVariants} layout>
        <FormDivider />
      </motion.div>

      <motion.div variants={itemVariants} layout>
        <GoogleSignInButton />
      </motion.div>
    </motion.div>
  );
};
