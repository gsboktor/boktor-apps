import { z } from 'zod';

const emailSchema = z.string().min(1, 'Email is required').email('Please enter a valid email address');

const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .regex(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
    'Password must contain uppercase, lowercase, number, and special character',
  );

const confirmPasswordSchema = z.string().min(1, 'Please confirm your password');

const passwordMismatch = 'Passwords do not match';

export const authFormSchema = z
  .object({
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: confirmPasswordSchema,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: passwordMismatch,
    path: ['confirmPassword'],
  });

export type AuthFormData = z.infer<typeof authFormSchema>;
export type AuthField = keyof AuthFormData;
export type ValidationErrors = Partial<Record<AuthField, string>>;

const getFirstError = (schema: z.ZodString, value: string) => schema.safeParse(value).error?.errors[0]?.message;

const fieldValidators: Record<AuthField, (data: AuthFormData) => string | undefined> = {
  email: ({ email }) => getFirstError(emailSchema, email),
  password: ({ password }) => getFirstError(passwordSchema, password),
  confirmPassword: ({ password, confirmPassword }) =>
    getFirstError(confirmPasswordSchema, confirmPassword) ?? (password === confirmPassword ? undefined : passwordMismatch),
};

export const getFieldError = (field: AuthField, data: AuthFormData) => fieldValidators[field](data);

export const getFormErrors = (data: AuthFormData): ValidationErrors => {
  const fieldErrors = authFormSchema.safeParse(data).error?.flatten().fieldErrors;

  return {
    email: fieldErrors?.email?.[0],
    password: fieldErrors?.password?.[0],
    confirmPassword: fieldErrors?.confirmPassword?.[0],
  };
};
