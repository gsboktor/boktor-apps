import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { AuthFormData } from '../authFormSchema';
import { useAuthForm } from '../useAuthForm';
import { AuthOptions } from './AuthOptions';
import { CreateAccountForm } from './CreateAccountForm';

export const AuthForm = () => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  // The state is here, so the entered values stay when the user goes back to the options.
  const form = useAuthForm();

  const handleSubmit = (data: AuthFormData) => {
    console.log('Form submitted:', data);
    // Handle form submission here
    alert('Form submitted successfully!');
  };

  return (
    <motion.div id="auth-form-container" layout transition={{ layout: { duration: 0.4, ease: 'easeInOut' } }}>
      <AnimatePresence mode="wait">
        {showCreateForm ? (
          <CreateAccountForm key="form-view" form={form} onBack={() => setShowCreateForm(false)} onSubmit={handleSubmit} />
        ) : (
          <AuthOptions key="buttons-view" onCreateAccount={() => setShowCreateForm(true)} />
        )}
      </AnimatePresence>
    </motion.div>
  );
};
