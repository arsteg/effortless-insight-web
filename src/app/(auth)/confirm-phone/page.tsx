'use client'

import { useEffect, useRef, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Smartphone, Clock, CheckCircle2, Loader2, AlertCircle } from 'lucide-react'

import { authApi } from '@/lib/api'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Skeleton } from '@/components/ui/skeleton'

function ConfirmPhoneLoading() {
  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <Skeleton className="h-12 w-12 mx-auto rounded-full" />
        <Skeleton className="h-6 w-48 mx-auto mt-4" />
      </CardHeader>
      <CardContent className="space-y-4">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-10 w-full" />
      </CardContent>
    </Card>
  )
}

export default function ConfirmPhonePage() {
  return (
    <Suspense fallback={<ConfirmPhoneLoading />}>
      <ConfirmPhoneContent />
    </Suspense>
  )
}

function ConfirmPhoneContent() {
  const searchParams = useSearchParams()
  const token = searchParams.get('token')

  const [maskedMobile, setMaskedMobile] = useState<string | null>(null)
  const [state, setState] = useState<'loading' | 'ready' | 'confirming' | 'confirmed' | 'error'>('loading')
  const [error, setError] = useState<string>()
  const [countdown, setCountdown] = useState(0)
  const fetchedRef = useRef(false)

  // Fetch QR info on mount
  useEffect(() => {
    if (!token || fetchedRef.current) return
    fetchedRef.current = true

    authApi.getQrConfirmInfo(token)
      .then((data) => {
        setMaskedMobile(data.maskedMobile)
        setCountdown(data.expiresIn)
        setState('ready')
      })
      .catch((e) => {
        const errorMessage = e && typeof e === 'object' && 'message' in e
          ? (e as Error).message
          : 'Invalid or expired link'
        setError(errorMessage)
        setState('error')
      })
  }, [token])

  // Countdown timer
  useEffect(() => {
    if (countdown <= 0 || state !== 'ready') return
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000)
    return () => clearTimeout(t)
  }, [countdown, state])

  // Derive expired state from countdown
  const isExpired = countdown === 0 && state === 'ready'

  const handleConfirm = async () => {
    if (!token) return
    setState('confirming')
    try {
      await authApi.confirmQr(token)
      setState('confirmed')
    } catch (e) {
      const errorMessage = e && typeof e === 'object' && 'message' in e
        ? (e as Error).message
        : 'Could not confirm. Please try again.'
      setError(errorMessage)
      setState('error')
    }
  }

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  if (!token) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardContent className="pt-6">
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Invalid link</AlertTitle>
            <AlertDescription>
              This confirmation link is missing required parameters. Please scan the QR code again.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      {state === 'loading' && (
        <CardContent className="pt-6 pb-6 flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          <p className="text-muted-foreground">Loading...</p>
        </CardContent>
      )}

      {state === 'ready' && !isExpired && (
        <>
          <CardHeader className="text-center">
            <div className="mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Smartphone className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-xl">Confirm Your Phone</CardTitle>
            <CardDescription className="text-lg font-medium">
              {maskedMobile}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-center text-muted-foreground">
              Tap the button below to confirm you have access to this device.
            </p>

            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>Expires in {formatTime(countdown)}</span>
            </div>

            <Button
              className="w-full"
              size="lg"
              onClick={handleConfirm}
            >
              Confirm
            </Button>

            <p className="text-center text-xs text-muted-foreground">
              This confirms smartphone access, not ownership of the phone number.
            </p>
          </CardContent>
        </>
      )}

      {state === 'confirming' && (
        <CardContent className="pt-6 pb-6 flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Confirming...</p>
        </CardContent>
      )}

      {state === 'confirmed' && (
        <>
          <CardHeader className="text-center">
            <div className="mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-mint-100">
              <CheckCircle2 className="h-8 w-8 text-mint-600" />
            </div>
            <CardTitle className="text-xl">Phone Confirmed!</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-center text-muted-foreground">
              You can close this page and continue on your computer.
            </p>
          </CardContent>
        </>
      )}

      {(state === 'error' || isExpired) && (
        <CardContent className="pt-6">
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Unable to confirm</AlertTitle>
            <AlertDescription>
              {isExpired
                ? 'This confirmation link has expired. Please request a new QR code.'
                : error || 'Something went wrong. Please try again.'}
            </AlertDescription>
          </Alert>
        </CardContent>
      )}
    </Card>
  )
}
