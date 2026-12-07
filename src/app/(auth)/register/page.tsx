'use client'

import { useState, useEffect, useRef, Suspense } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { AlertCircle, Eye, EyeOff, Loader2, CheckCircle2, ShieldCheck, QrCode, Smartphone, X } from 'lucide-react'

import { registerSchema, type RegisterFormData } from '@/lib/validations/auth'
import { authApi, type MobileVerificationSettings } from '@/lib/api'
import { getDeviceMetadata, storeUtmParams, getStoredUtmParams } from '@/lib/device-metadata'
import type { ApiError } from '@/types'
import { useToast } from '@/hooks/use-toast'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { OAuthButtons } from '@/components/auth'
import { Skeleton } from '@/components/ui/skeleton'

function RegisterLoading() {
  return (
    <Card>
      <CardHeader className="space-y-1">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-72" />
      </CardHeader>
      <CardContent className="space-y-4">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </CardContent>
    </Card>
  )
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<RegisterLoading />}>
      <RegisterForm />
    </Suspense>
  )
}

function RegisterForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirectTo = searchParams.get('redirect')
  const { toast } = useToast()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  // Mobile OTP verification state. The backend rejects signups without a
  // verification token, so the form can't be submitted until otpState is
  // 'verified'. Changing the mobile number resets the whole flow.
  const [otpState, setOtpState] = useState<'idle' | 'sent' | 'verified'>('idle')
  const [otpValue, setOtpValue] = useState('')
  const [otpSending, setOtpSending] = useState(false)
  const [otpVerifying, setOtpVerifying] = useState(false)
  const [otpError, setOtpError] = useState<string | null>(null)
  const [otpInfo, setOtpInfo] = useState<string | null>(null)
  const [resendIn, setResendIn] = useState(0)
  const [verificationToken, setVerificationToken] = useState<string | null>(null)
  // The mobile number the current OTP flow is bound to
  const otpMobileRef = useRef<string | null>(null)

  // QR-based verification state (alternative to SMS OTP)
  const [verificationMethod, setVerificationMethod] = useState<'otp' | 'qr'>('otp')
  const [qrSessionId, setQrSessionId] = useState<string | null>(null)
  const [qrImage, setQrImage] = useState<string | null>(null)
  const [qrLoading, setQrLoading] = useState(false)
  const [qrCountdown, setQrCountdown] = useState(0)
  const qrPollingRef = useRef<NodeJS.Timeout | null>(null)

  // Verification settings from server config
  const [verificationSettings, setVerificationSettings] = useState<MobileVerificationSettings | null>(null)
  const [settingsLoading, setSettingsLoading] = useState(true)

  const form = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      mobile: '',
      acceptTerms: false,
      isCA: false,
    },
  })

  const watchedMobile = form.watch('mobile')

  // Store UTM parameters on mount so they persist across page navigations
  useEffect(() => {
    storeUtmParams()
  }, [])

  // Fetch verification settings on mount
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const settings = await authApi.getVerificationSettings()
        setVerificationSettings(settings)
        // Set default verification method based on what's enabled
        if (settings.qrEnabled && !settings.smsOtpEnabled) {
          setVerificationMethod('qr')
        } else if (settings.smsOtpEnabled && !settings.qrEnabled) {
          setVerificationMethod('otp')
        }
        // If neither is enabled but verification is not required, mark as verified
        if (!settings.verificationRequired) {
          setOtpState('verified')
        }
      } catch (error) {
        console.error('Failed to fetch verification settings:', error)
        // Default to both enabled if settings fetch fails
        setVerificationSettings({ smsOtpEnabled: true, qrEnabled: true, verificationRequired: true })
      } finally {
        setSettingsLoading(false)
      }
    }
    fetchSettings()
  }, [])

  // Reset verification if the user edits the mobile number after sending/verifying
  useEffect(() => {
    const hasActiveVerification = otpState !== 'idle' || qrSessionId !== null
    if (hasActiveVerification && watchedMobile !== otpMobileRef.current) {
      setOtpState('idle')
      setOtpValue('')
      setOtpError(null)
      setOtpInfo(null)
      setResendIn(0)
      setVerificationToken(null)
      otpMobileRef.current = null
      // Also reset QR flow
      if (qrPollingRef.current) {
        clearInterval(qrPollingRef.current)
        qrPollingRef.current = null
      }
      setQrSessionId(null)
      setQrImage(null)
      setQrCountdown(0)
    }
  }, [watchedMobile, otpState, qrSessionId])

  // Resend cooldown countdown
  useEffect(() => {
    if (resendIn <= 0) return
    const timer = setTimeout(() => setResendIn((s) => s - 1), 1000)
    return () => clearTimeout(timer)
  }, [resendIn])

  const resetOtpFlow = () => {
    setOtpState('idle')
    setOtpValue('')
    setResendIn(0)
    setVerificationToken(null)
    otpMobileRef.current = null
  }

  const resetQrFlow = () => {
    if (qrPollingRef.current) {
      clearInterval(qrPollingRef.current)
      qrPollingRef.current = null
    }
    setQrSessionId(null)
    setQrImage(null)
    setQrCountdown(0)
  }

  const resetAllVerification = () => {
    resetOtpFlow()
    resetQrFlow()
  }

  // QR countdown timer
  useEffect(() => {
    if (qrCountdown <= 0 || !qrImage) return
    const t = setTimeout(() => setQrCountdown((c) => c - 1), 1000)
    return () => clearTimeout(t)
  }, [qrCountdown, qrImage])

  // Derive QR expired state (avoid setState in effect)
  const isQrExpired = qrCountdown === 0 && qrImage !== null

  // Cleanup QR polling on unmount
  useEffect(() => {
    return () => {
      if (qrPollingRef.current) {
        clearInterval(qrPollingRef.current)
      }
    }
  }, [])

  const handleShowQr = async () => {
    setOtpError(null)
    setOtpInfo(null)
    const valid = await form.trigger('mobile')
    if (!valid) return

    const mobile = form.getValues('mobile')
    if (!mobile) return
    setQrLoading(true)
    try {
      const result = await authApi.createQrSession(mobile)
      otpMobileRef.current = mobile
      setQrSessionId(result.sessionId)
      setQrImage(result.qrImage)
      setQrCountdown(result.expiresIn)
      setVerificationMethod('qr')

      // Start polling for confirmation
      qrPollingRef.current = setInterval(async () => {
        try {
          const status = await authApi.getQrStatus(result.sessionId)
          if (status.status === 'Confirmed') {
            if (qrPollingRef.current) {
              clearInterval(qrPollingRef.current)
              qrPollingRef.current = null
            }
            // Get the verification token
            const tokenResult = await authApi.getQrVerificationToken(result.sessionId)
            setVerificationToken(tokenResult.verificationToken)
            setOtpState('verified')
            resetQrFlow()
          } else if (status.status === 'Expired') {
            if (qrPollingRef.current) {
              clearInterval(qrPollingRef.current)
              qrPollingRef.current = null
            }
            resetQrFlow()
            setOtpError('QR code expired. Please generate a new one.')
          }
        } catch {
          // Polling error, continue polling
        }
      }, 2000) // Poll every 2 seconds
    } catch (error: unknown) {
      const apiError =
        error && typeof error === 'object' && 'code' in error ? (error as ApiError) : null
      if (apiError?.code === 'QR_CONFIRMATION_DISABLED') {
        setOtpError('QR verification is not available. Please use SMS OTP.')
        setVerificationMethod('otp')
      } else if (apiError?.code === 'RATE_LIMIT_EXCEEDED') {
        setOtpError(apiError.message || 'Too many requests. Please try again later.')
      } else {
        setOtpError(apiError?.message || 'Could not generate QR code. Please try again.')
      }
    } finally {
      setQrLoading(false)
    }
  }

  const handleSwitchToOtp = () => {
    resetQrFlow()
    setVerificationMethod('otp')
  }

  const handleSwitchToQr = () => {
    resetOtpFlow()
    setVerificationMethod('qr')
  }

  const handleSendOtp = async () => {
    setOtpError(null)
    setOtpInfo(null)
    const valid = await form.trigger('mobile')
    if (!valid) return

    const mobile = form.getValues('mobile')
    if (!mobile) return
    setOtpSending(true)
    try {
      const result = await authApi.requestSignupOtp(mobile)
      otpMobileRef.current = mobile
      setOtpState('sent')
      setOtpValue('')
      setResendIn(result.retryAfter || 60)
      setOtpInfo(`OTP sent to ${result.maskedMobile}`)
    } catch (error: unknown) {
      const apiError =
        error && typeof error === 'object' && 'code' in error ? (error as ApiError) : null
      if (apiError?.code === 'MOBILE_EXISTS') {
        form.setError('mobile', {
          type: 'server',
          message: 'This mobile number is already registered. Try signing in instead.',
        })
      } else if (apiError?.code === 'RATE_LIMIT_EXCEEDED') {
        setOtpError(apiError.message || 'Too many OTP requests. Please try again later.')
      } else {
        setOtpError(apiError?.message || 'Could not send OTP. Please try again.')
      }
    } finally {
      setOtpSending(false)
    }
  }

  const handleVerifyOtp = async () => {
    if (otpValue.length < 4) {
      setOtpError('Please enter the OTP sent to your mobile')
      return
    }
    setOtpError(null)
    setOtpVerifying(true)
    try {
      // Include UTM params so they're stored with the SignupAttempt
      const utmParams = getStoredUtmParams()
      const result = await authApi.verifySignupOtp(otpMobileRef.current ?? '', otpValue, {
        name: form.getValues('name'),
        email: form.getValues('email'),
        ...utmParams,
      })
      setVerificationToken(result.verificationToken)
      setOtpState('verified')
      setOtpInfo(null)
    } catch (error: unknown) {
      const apiError =
        error && typeof error === 'object' && 'code' in error ? (error as ApiError) : null
      if (apiError?.code === 'MAX_ATTEMPTS_EXCEEDED') {
        setOtpError('Too many incorrect attempts. Please request a new OTP.')
        setOtpValue('')
      } else {
        setOtpError('Incorrect OTP. Please check and try again.')
      }
    } finally {
      setOtpVerifying(false)
    }
  }

  // Server-side validation errors come back keyed by DTO property name
  // (e.g. "Password"); map them onto the matching form fields.
  const serverFieldMap: Record<string, keyof RegisterFormData> = {
    name: 'name',
    email: 'email',
    password: 'password',
    mobile: 'mobile',
    acceptterms: 'acceptTerms',
  }

  const applyServerErrors = (error: ApiError): void => {
    const unmappedMessages: string[] = []
    let firstErrorField: keyof RegisterFormData | null = null

    for (const [key, messages] of Object.entries(error.errors ?? {})) {
      if (messages.length === 0) continue
      const field = serverFieldMap[key.toLowerCase().replace(/^request\./, '')]
      if (field) {
        form.setError(field, { type: 'server', message: messages.join(' ') })
        firstErrorField = firstErrorField ?? field
      } else {
        unmappedMessages.push(...messages)
      }
    }

    if (error.code === 'EMAIL_EXISTS') {
      form.setError('email', {
        type: 'server',
        message: 'This email is already registered. Try signing in instead.',
      })
      firstErrorField = firstErrorField ?? 'email'
    } else if (error.code === 'MOBILE_EXISTS') {
      form.setError('mobile', {
        type: 'server',
        message: 'This mobile number is already registered.',
      })
      firstErrorField = firstErrorField ?? 'mobile'
    } else if (error.code === 'MOBILE_NOT_VERIFIED' || error.code === 'MOBILE_REQUIRED') {
      // Verification token expired or was consumed — restart the OTP flow
      resetOtpFlow()
      form.setError('mobile', {
        type: 'server',
        message: 'Mobile verification expired. Please verify your number again.',
      })
      firstErrorField = firstErrorField ?? 'mobile'
    }

    if (firstErrorField) {
      setServerError(unmappedMessages.length > 0 ? unmappedMessages.join(' ') : null)
      form.setFocus(firstErrorField)
    } else {
      setServerError(
        [error.message || 'Registration failed. Please try again.', ...unmappedMessages].join(' ')
      )
    }
  }

  const onSubmit = async (data: RegisterFormData) => {
    // Only require verification if the server config says so
    const verificationRequired = verificationSettings?.verificationRequired ?? true
    if (verificationRequired && (otpState !== 'verified' || !verificationToken)) {
      form.setError('mobile', {
        type: 'manual',
        message: 'Please verify your mobile number with OTP before creating your account.',
      })
      form.setFocus('mobile')
      return
    }

    setIsLoading(true)
    setServerError(null)
    try {
      // Collect device metadata and UTM parameters
      const deviceInfo = getDeviceMetadata()
      const utmParams = getStoredUtmParams()

      await authApi.register({
        name: data.name,
        email: data.email,
        password: data.password,
        mobile: data.mobile,
        acceptTerms: data.acceptTerms,
        // Only include verification token if verification was required
        mobileVerificationToken: verificationRequired ? (verificationToken ?? undefined) : undefined,
        isCA: data.isCA,
        deviceInfo,
        ...utmParams,
      })

      setIsSuccess(true)
      toast({
        title: 'Registration successful!',
        description: 'Please check your email to verify your account.',
        variant: 'success',
      })
    } catch (error: unknown) {
      if (error && typeof error === 'object' && 'code' in error) {
        applyServerErrors(error as ApiError)
      } else {
        setServerError('Registration failed. Please check your connection and try again.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  // Show success state
  if (isSuccess) {
    return (
      <Card>
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <CheckCircle2 className="h-16 w-16 text-mint-500" />
          </div>
          <CardTitle className="text-2xl font-bold">Check your email</CardTitle>
          <CardDescription className="text-base">
            We&apos;ve sent a verification link to{' '}
            <span className="font-medium text-foreground">
              {form.getValues('email')}
            </span>
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-center">
          <p className="text-sm text-muted-foreground">
            Click the link in the email to verify your account and get started.
            The link will expire in 24 hours.
          </p>
          <div className="pt-4">
            <Button variant="outline" asChild>
              <Link href={redirectTo ? `/login?redirect=${encodeURIComponent(redirectTo)}` : '/login'}>
                Back to login
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold">Create an account</CardTitle>
        <CardDescription>
          Enter your details to get started with EffortlessInsight
        </CardDescription>
      </CardHeader>
      <CardContent>
        {serverError && (
          <Alert variant="destructive" className="mb-4">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Registration failed</AlertTitle>
            <AlertDescription>{serverError}</AlertDescription>
          </Alert>
        )}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="John Doe"
                      autoComplete="name"
                      disabled={isLoading}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                      disabled={isLoading}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="mobile"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Mobile Number
                    {!verificationSettings?.verificationRequired && (
                      <span className="ml-1 text-muted-foreground font-normal">(Optional)</span>
                    )}
                  </FormLabel>
                  <div className="flex gap-2">
                    <FormControl>
                      <div className="relative flex-1">
                        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 select-none text-sm text-muted-foreground">
                          +91
                        </span>
                        <Input
                          type="tel"
                          inputMode="numeric"
                          placeholder="9876543210"
                          autoComplete="tel"
                          maxLength={10}
                          disabled={isLoading}
                          className="pl-11"
                          {...field}
                          onChange={(e) => {
                            // Keep only the 10-digit subscriber number. Strip
                            // non-digits and a country-code prefix users often
                            // add (91 / 0), so "+91 93113…" or "091…" normalise
                            // to the bare 10 digits the backend expects.
                            let digits = e.target.value.replace(/\D/g, '')
                            if (digits.length > 10 && digits.startsWith('91')) {
                              digits = digits.slice(2)
                            }
                            if (digits.length > 10 && digits.startsWith('0')) {
                              digits = digits.slice(1)
                            }
                            field.onChange(digits.slice(0, 10))
                          }}
                        />
                      </div>
                    </FormControl>
                    {/* Show Verify button only if verification is required and at least one method is enabled */}
                    {otpState !== 'verified' && !qrImage && verificationSettings?.verificationRequired &&
                     (verificationSettings?.smsOtpEnabled || verificationSettings?.qrEnabled) && (
                      <Button
                        type="button"
                        variant="outline"
                        className="shrink-0"
                        onClick={verificationMethod === 'otp' ? handleSendOtp : handleShowQr}
                        disabled={isLoading || otpSending || qrLoading || resendIn > 0 || settingsLoading}
                      >
                        {otpSending || qrLoading ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : resendIn > 0 ? (
                          `Resend in ${resendIn}s`
                        ) : otpState === 'sent' ? (
                          'Resend OTP'
                        ) : (
                          'Verify'
                        )}
                      </Button>
                    )}
                  </div>
                  {verificationSettings?.verificationRequired && otpState === 'verified' && (
                    <p className="flex items-center gap-1.5 text-sm font-medium text-mint-600">
                      <ShieldCheck className="h-4 w-4" />
                      Mobile number verified
                    </p>
                  )}
                  {verificationSettings?.verificationRequired && otpState !== 'verified' && !qrImage && (
                    <FormDescription>
                      {verificationSettings?.smsOtpEnabled && verificationSettings?.qrEnabled ? (
                        <>We&apos;ll verify your number via {verificationMethod === 'otp' ? 'SMS OTP' : 'QR code scan'}</>
                      ) : verificationSettings?.qrEnabled ? (
                        <>We&apos;ll verify your number via QR code scan</>
                      ) : verificationSettings?.smsOtpEnabled ? (
                        <>We&apos;ll verify your number via SMS OTP</>
                      ) : (
                        <span className="text-destructive">No verification method available</span>
                      )}
                    </FormDescription>
                  )}
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* OTP verification section */}
            {otpState === 'sent' && verificationMethod === 'otp' && (
              <div className="space-y-3 rounded-md border bg-muted/40 p-3">
                {otpInfo && (
                  <p className="text-sm text-muted-foreground">{otpInfo}</p>
                )}
                <div className="flex gap-2">
                  <Input
                    type="text"
                    inputMode="numeric"
                    placeholder="Enter OTP"
                    maxLength={6}
                    value={otpValue}
                    onChange={(e) =>
                      setOtpValue(e.target.value.replace(/\D/g, ''))
                    }
                    disabled={isLoading || otpVerifying}
                    autoComplete="one-time-code"
                  />
                  <Button
                    type="button"
                    className="shrink-0"
                    onClick={handleVerifyOtp}
                    disabled={isLoading || otpVerifying || otpValue.length < 4}
                  >
                    {otpVerifying ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Verifying...
                      </>
                    ) : (
                      'Verify OTP'
                    )}
                  </Button>
                </div>
                {otpError && (
                  <p className="text-sm font-medium text-destructive">{otpError}</p>
                )}
                {/* Only show QR switch option if QR is enabled */}
                {verificationSettings?.qrEnabled && (
                  <button
                    type="button"
                    className="text-xs text-muted-foreground hover:text-foreground underline"
                    onClick={handleSwitchToQr}
                  >
                    Can&apos;t receive SMS? Use QR code instead
                  </button>
                )}
              </div>
            )}

            {/* QR code verification section */}
            {qrImage && otpState !== 'verified' && !isQrExpired && (
              <div className="space-y-3 rounded-md border bg-muted/40 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">Scan with your phone</p>
                  {/* Only show close/switch button if SMS OTP is enabled */}
                  {verificationSettings?.smsOtpEnabled && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6"
                      onClick={handleSwitchToOtp}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
                <div className="flex justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={qrImage}
                    alt="QR Code for phone verification"
                    className="h-40 w-40 rounded-md"
                  />
                </div>
                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <Smartphone className="h-4 w-4" />
                  <span>Scan and tap &quot;Confirm&quot; on your phone</span>
                </div>
                <p className="text-center text-xs text-muted-foreground">
                  Expires in {Math.floor(qrCountdown / 60)}:{(qrCountdown % 60).toString().padStart(2, '0')}
                </p>
                {otpError && (
                  <p className="text-sm font-medium text-destructive text-center">{otpError}</p>
                )}
                {/* Only show SMS switch option if SMS OTP is enabled */}
                {verificationSettings?.smsOtpEnabled && (
                  <button
                    type="button"
                    className="w-full text-xs text-muted-foreground hover:text-foreground underline"
                    onClick={handleSwitchToOtp}
                  >
                    Prefer SMS? Use OTP instead
                  </button>
                )}
              </div>
            )}

            {/* QR expired state */}
            {isQrExpired && otpState !== 'verified' && (
              <div className="space-y-3 rounded-md border border-destructive/50 bg-destructive/5 p-4">
                <p className="text-sm font-medium text-destructive text-center">
                  QR code expired. Please generate a new one.
                </p>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1"
                    onClick={handleShowQr}
                    disabled={qrLoading}
                  >
                    {qrLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      'Generate new QR'
                    )}
                  </Button>
                  {/* Only show SMS option if SMS OTP is enabled */}
                  {verificationSettings?.smsOtpEnabled && (
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={handleSwitchToOtp}
                    >
                      Use SMS
                    </Button>
                  )}
                </div>
              </div>
            )}

            {/* Verification method toggle when idle - only show when verification is required AND BOTH methods are enabled */}
            {verificationSettings?.verificationRequired && otpState === 'idle' && !qrImage && !isQrExpired &&
             verificationSettings?.smsOtpEnabled && verificationSettings?.qrEnabled && (
              <div className="flex justify-center">
                <button
                  type="button"
                  className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1.5"
                  onClick={() => setVerificationMethod(verificationMethod === 'otp' ? 'qr' : 'otp')}
                >
                  {verificationMethod === 'otp' ? (
                    <>
                      <QrCode className="h-3.5 w-3.5" />
                      Use QR code instead of SMS
                    </>
                  ) : (
                    <>
                      <Smartphone className="h-3.5 w-3.5" />
                      Use SMS OTP instead
                    </>
                  )}
                </button>
              </div>
            )}

            {otpState !== 'sent' && !qrImage && otpError && (
              <p className="text-sm font-medium text-destructive">{otpError}</p>
            )}

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Create a strong password"
                        autoComplete="new-password"
                        disabled={isLoading}
                        {...field}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                        disabled={isLoading}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <Eye className="h-4 w-4 text-muted-foreground" />
                        )}
                      </Button>
                    </div>
                  </FormControl>
                  <FormDescription>
                    At least 8 characters with uppercase, lowercase, number,
                    and special character
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Confirm Password</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input
                        type={showConfirmPassword ? 'text' : 'password'}
                        placeholder="Confirm your password"
                        autoComplete="new-password"
                        disabled={isLoading}
                        {...field}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        disabled={isLoading}
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <Eye className="h-4 w-4 text-muted-foreground" />
                        )}
                      </Button>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="isCA"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-2 space-y-0">
                  <FormControl>
                    <Checkbox
                      id="isCA"
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      disabled={isLoading}
                      className="mt-0.5"
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <label
                      htmlFor="isCA"
                      className="text-sm font-normal cursor-pointer leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      I&apos;m a Chartered Accountant
                    </label>
                    {/* <FormDescription>
                      Sign up as a CA to manage GST notices for your clients. Your own
                      organization won&apos;t require a GSTIN, and once an admin enables free
                      access you can invite clients at no cost.
                    </FormDescription> */}
                  </div>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="acceptTerms"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-2 space-y-0">
                  <FormControl>
                    <Checkbox
                      id="acceptTerms"
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      disabled={isLoading}
                      className="mt-0.5"
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <label
                      htmlFor="acceptTerms"
                      className="text-sm font-normal cursor-pointer leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      I agree to the{' '}
                      <Link
                        href="/terms"
                        className="text-primary hover:underline"
                        target="_blank"
                      >
                        Terms of Service
                      </Link>{' '}
                      and{' '}
                      <Link
                        href="/privacy"
                        className="text-primary hover:underline"
                        target="_blank"
                      >
                        Privacy Policy
                      </Link>
                    </label>
                    <FormMessage />
                  </div>
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full"
              disabled={isLoading || settingsLoading || (verificationSettings?.verificationRequired && otpState !== 'verified')}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating account...
                </>
              ) : settingsLoading ? (
                'Loading...'
              ) : verificationSettings?.verificationRequired && otpState !== 'verified' ? (
                'Verify mobile to continue'
              ) : (
                'Create account'
              )}
            </Button>
          </form>
        </Form>

        <OAuthButtons mode="register" disabled={isLoading} redirectTo={redirectTo || undefined} />
      </CardContent>
      <CardFooter className="flex flex-col space-y-4">
        <div className="text-sm text-center text-muted-foreground">
          Already have an account?{' '}
          <Link
            href={redirectTo ? `/login?redirect=${encodeURIComponent(redirectTo)}` : '/login'}
            className="text-primary hover:underline"
          >
            Sign in
          </Link>
        </div>
      </CardFooter>
    </Card>
  )
}
