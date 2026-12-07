import { z } from 'zod'

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(8, 'Password must be at least 8 characters'),
  rememberMe: z.boolean().optional().default(false),
})

export type LoginFormData = z.infer<typeof loginSchema>

export const registerSchema = z
  .object({
    // Spaces between words are fine; leading spaces and space-only names are not
    name: z
      .string()
      .min(1, 'Name is required')
      .max(100, 'Name must be less than 100 characters')
      .refine((val) => val.trim().length > 0, 'Name cannot be only spaces')
      .refine((val) => !/^\s/.test(val), 'Name cannot start with a space')
      .refine((val) => val.trim().length >= 2, 'Name must be at least 2 characters'),
    email: z
      .string()
      .min(1, 'Email is required')
      .email('Please enter a valid email address'),
    password: z
      .string()
      .min(1, 'Password is required')
      .min(8, 'Password must be at least 8 characters')
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        'Password must contain at least one uppercase letter, one lowercase letter, and one number'
      )
      .regex(
        /[^a-zA-Z0-9]/,
        'Password must contain at least one special character'
      )
      .refine(
        (val) => new Set(val).size >= 4,
        'Password must contain at least 4 different characters'
      ),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
    mobile: z
      .string()
      .regex(
        /^([6-9]\d{9})?$/,
        'Please enter a valid 10-digit Indian mobile number'
      )
      .optional()
      .or(z.literal('')),
    acceptTerms: z.boolean().refine((val) => val === true, {
      message: 'You must accept the terms and conditions',
    }),
    isCA: z.boolean().default(false),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })

export type RegisterFormData = z.infer<typeof registerSchema>

// Google/Microsoft sign-ups finish here: same mobile, terms and CA rules as /register
export const completeSignupSchema = z.object({
  mobile: z
    .string()
    .min(1, 'Mobile number is required')
    .regex(/^[6-9]\d{9}$/, 'Please enter a valid 10-digit Indian mobile number'),
  acceptTerms: z.boolean().refine((val) => val === true, {
    message: 'You must accept the terms and conditions',
  }),
  isCA: z.boolean().default(false),
})

export type CompleteSignupFormData = z.infer<typeof completeSignupSchema>

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
})

export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>

export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(1, 'Password is required')
      .min(8, 'Password must be at least 8 characters')
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        'Password must contain at least one uppercase letter, one lowercase letter, and one number'
      )
      .regex(
        /[^a-zA-Z0-9]/,
        'Password must contain at least one special character'
      )
      .refine(
        (val) => new Set(val).size >= 4,
        'Password must contain at least 4 different characters'
      ),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })

export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>

export const verifyEmailSchema = z.object({
  token: z.string().min(1, 'Verification token is required'),
})

export type VerifyEmailFormData = z.infer<typeof verifyEmailSchema>
