import { useState } from 'react';
import { AuthField, AuthFormData, authFormSchema, getFieldError, getFormErrors, ValidationErrors } from './authFormSchema';

export const useAuthForm = () => {
  const [formData, setFormData] = useState<AuthFormData>({ email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<Partial<Record<AuthField, boolean>>>({});

  const updateField = (field: AuthField, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validateField = (field: AuthField) => {
    const error = getFieldError(field, formData);
    if (error) setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const leaveField = (field: AuthField) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateField(field);
    if (field === 'password' && touched.confirmPassword) validateField('confirmPassword');
  };

  const getFieldProps = (field: AuthField) => ({
    value: formData[field],
    error: touched[field] ? errors[field] : undefined,
    onChange: (value: string) => updateField(field, value),
    onBlur: () => leaveField(field),
  });

  const submit = (onSubmit: (data: AuthFormData) => void) => {
    if (authFormSchema.safeParse(formData).success) {
      onSubmit(formData);
      return;
    }

    setErrors(getFormErrors(formData));
    setTouched({ email: true, password: true, confirmPassword: true });
  };

  return { isFormValid: authFormSchema.safeParse(formData).success, getFieldProps, submit };
};
