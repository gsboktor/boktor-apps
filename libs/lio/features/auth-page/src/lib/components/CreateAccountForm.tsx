import { motion } from 'framer-motion';
import { AuthFormData } from '../authFormSchema';
import { useAuthForm } from '../useAuthForm';
import { BackButton } from './BackButton';
import { InputField } from './InputField';
import { SubmitButton } from './SubmitButton';
import { containerVariants, itemVariants } from './variants';

interface CreateAccountFormProps {
  form: ReturnType<typeof useAuthForm>;
  onBack: () => void;
  onSubmit: (data: AuthFormData) => void;
}

export const CreateAccountForm = ({ form, onBack, onSubmit }: CreateAccountFormProps) => {
  return (
    <motion.div className="relative" variants={containerVariants} initial="hidden" animate="visible" exit="exit" layout>
      <BackButton onClick={onBack} />

      <motion.form id="auth-form" className="space-y-4 pt-8" onSubmit={(e) => e.preventDefault()} variants={containerVariants}>
        <motion.div variants={itemVariants} layout>
          <InputField
            id="auth-email-input"
            label="Email Address"
            type="email"
            {...form.getFieldProps('email')}
            placeholder="Enter your email address"
          />
        </motion.div>

        <motion.div variants={itemVariants} layout>
          <InputField
            id="auth-password-input"
            label="Password"
            type="password"
            {...form.getFieldProps('password')}
            placeholder="Enter your password"
          />
        </motion.div>

        <motion.div variants={itemVariants} layout>
          <InputField
            id="auth-confirm-password-input"
            label="Confirm Password"
            type="password"
            {...form.getFieldProps('confirmPassword')}
            placeholder="Re-enter your password"
          />
        </motion.div>

        <div id="auth-submit-button-description" className="sr-only">
          Submit button is {form.isFormValid ? 'enabled' : 'disabled'}.
          {!form.isFormValid && 'Please fill in all required fields correctly to enable submission.'}
        </div>

        <motion.div variants={itemVariants} layout>
          <SubmitButton isEnabled={form.isFormValid} onClick={() => form.submit(onSubmit)}>
            Create Account
          </SubmitButton>
        </motion.div>
      </motion.form>
    </motion.div>
  );
};
