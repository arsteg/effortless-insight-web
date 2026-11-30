import { apiClient, setTokens, clearTokens, refreshAccessToken } from './client'
import { track } from '@/lib/analytics'
import type {
  ApiResponse,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  SignupOtpResponse,
  MobileVerificationResponse,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  ChangePasswordRequest,
  VerifyEmailRequest,
  User,
  RefreshTokenRequest,
  TokenResponse,
  SessionListResponse,
  SwitchOrganizationRequest,
  SwitchOrganizationResponse,
  TwoFactorRequiredResponse,
} from '@/types'

export interface TwoFactorSetupResponse {
  secret: string
  qrCodeDataUrl: string
}

export interface TwoFactorVerifySetupResponse {
  recoveryCodes: string[]
}

export interface TwoFactorLoginRequest {
  partialToken: string
  code: string
}

export interface TwoFactorLoginResponse {
  accessToken: string
  refreshToken: string
  tokenType: string
  expiresIn: number
  backupCodeUsed: boolean
}

// OAuth types
export interface OAuthProviderInfo {
  name: string        // Provider identifier (e.g., "google", "microsoft")
  displayName: string // Human-readable name (e.g., "Google", "Microsoft")
  enabled: boolean
}

export interface OAuthProvidersResponse {
  providers: OAuthProviderInfo[]
}

export interface OAuthLoginUrlResponse {
  loginUrl: string
  provider: string
}

export interface OAuthCallbackRequest {
  code: string
  state: string  // Required for CSRF protection
  deviceInfo?: {
    platform: 'web' | 'ios' | 'android'
    timezone?: string
    screenWidth?: number
    screenHeight?: number
    colorDepth?: number
    isTouchDevice?: boolean
  }
  // UTM tracking parameters
  utmSource?: string
  utmMedium?: string
  utmCampaign?: string
  utmTerm?: string
  utmContent?: string
}

export interface UserOAuthInfoResponse {
  provider: string | null
  providerId: string | null
  hasPassword: boolean
}

export interface LinkedOAuthProviderDto {
  id: string
  provider: string
  email: string | null
  displayName: string | null
  avatarUrl: string | null
  linkedAt: string
  lastUsedAt: string | null
}

export interface UserOAuthProvidersResponse {
  linkedProviders: LinkedOAuthProviderDto[]
  availableProviders: string[]
  hasPassword: boolean
}

export interface DisconnectOAuthRequest {
  provider: string
  password: string
}

// QR phone verification types
export interface QrSessionResponse {
  sessionId: string
  qrUrl: string
  qrImage: string  // Base64 data URL
  expiresIn: number
}

export interface QrStatusResponse {
  status: 'Pending' | 'Confirmed' | 'Expired'
  expiresIn: number
  confirmedAt?: string
}

export interface QrConfirmInfoResponse {
  maskedMobile: string
  expiresIn: number
}

export interface QrConfirmResponse {
  success: boolean
  message: string
}

export interface QrVerificationTokenResponse {
  verificationToken: string
  expiresIn: number
}

// Mobile verification settings
export interface MobileVerificationSettings {
  smsOtpEnabled: boolean
  qrEnabled: boolean
  verificationRequired: boolean
}

export const authApi = {
  // Registration & verification
  async register(data: RegisterRequest): Promise<RegisterResponse> {
    const response = await apiClient.post<ApiResponse<RegisterResponse>>('/auth/register', data)
    track('signup_completed')
    return response.data.data
  },

  // Get mobile verification settings (which methods are enabled)
  async getVerificationSettings(): Promise<MobileVerificationSettings> {
    const response = await apiClient.get<ApiResponse<MobileVerificationSettings>>(
      '/auth/signup/verification-settings'
    )
    return response.data.data
  },

  // Signup mobile OTP (backend enforces verification before account creation)
  async requestSignupOtp(mobile: string): Promise<SignupOtpResponse> {
    const response = await apiClient.post<ApiResponse<SignupOtpResponse>>(
      '/auth/signup/otp/request',
      { mobile }
    )
    track('signup_started')
    return response.data.data
  },

  async verifySignupOtp(
    mobile: string,
    otp: string,
    details?: {
      name?: string
      email?: string
      utmSource?: string
      utmMedium?: string
      utmCampaign?: string
      utmTerm?: string
      utmContent?: string
    }
  ): Promise<MobileVerificationResponse> {
    const response = await apiClient.post<ApiResponse<MobileVerificationResponse>>(
      '/auth/signup/otp/verify',
      // name/email let the backend record the lead for admin follow-up if
      // the visitor verifies but never completes registration
      {
        mobile,
        otp,
        name: details?.name || undefined,
        email: details?.email || undefined,
        source: 'web',
        utmSource: details?.utmSource || undefined,
        utmMedium: details?.utmMedium || undefined,
        utmCampaign: details?.utmCampaign || undefined,
        utmTerm: details?.utmTerm || undefined,
        utmContent: details?.utmContent || undefined,
      }
    )
    track('signup_mobile_verified')
    return response.data.data
  },

  // QR-based phone verification (alternative to SMS OTP)
  async createQrSession(mobile: string): Promise<QrSessionResponse> {
    const response = await apiClient.post<ApiResponse<QrSessionResponse>>(
      '/auth/signup/qr/create',
      { mobile }
    )
    track('signup_qr_created')
    return response.data.data
  },

  async getQrStatus(sessionId: string): Promise<QrStatusResponse> {
    const response = await apiClient.get<ApiResponse<QrStatusResponse>>(
      `/auth/signup/qr/status/${sessionId}`
    )
    return response.data.data
  },

  async getQrConfirmInfo(token: string): Promise<QrConfirmInfoResponse> {
    const response = await apiClient.get<ApiResponse<QrConfirmInfoResponse>>(
      '/auth/signup/qr/info',
      { params: { token } }
    )
    return response.data.data
  },

  async confirmQr(token: string): Promise<QrConfirmResponse> {
    const response = await apiClient.post<ApiResponse<QrConfirmResponse>>(
      '/auth/signup/qr/confirm',
      { token }
    )
    return response.data.data
  },

  async getQrVerificationToken(sessionId: string): Promise<QrVerificationTokenResponse> {
    const response = await apiClient.post<ApiResponse<QrVerificationTokenResponse>>(
      `/auth/signup/qr/token/${sessionId}`
    )
    track('signup_qr_verified')
    return response.data.data
  },

  // Complete signup (Google/Microsoft accounts): verify mobile while signed in
  async requestCompleteSignupOtp(mobile: string): Promise<SignupOtpResponse> {
    const response = await apiClient.post<ApiResponse<SignupOtpResponse>>(
      '/auth/complete-signup/otp',
      { mobile }
    )
    return response.data.data
  },

  async completeSignup(data: {
    mobile: string
    otp: string
    acceptTerms: boolean
    isCA: boolean
  }): Promise<void> {
    await apiClient.post('/auth/complete-signup', data)
    // The current token still says mobile_verified=false; get one that says true
    await refreshAccessToken()
    track('signup_mobile_verified')
  },

  async verifyEmail(data: VerifyEmailRequest): Promise<void> {
    await apiClient.post('/auth/verify-email', data)
  },

  // Login
  async login(data: LoginRequest): Promise<LoginResponse | TwoFactorRequiredResponse> {
    const response = await apiClient.post<ApiResponse<LoginResponse | TwoFactorRequiredResponse>>(
      '/auth/login',
      data
    )
    const result = response.data.data

    // Store tokens if login successful (not 2FA required)
    if ('accessToken' in result) {
      setTokens(result.accessToken, result.refreshToken)
      track('login')
    }

    return result
  },

  async logout(): Promise<void> {
    // Before clearTokens so the event flushes while still authenticated
    track('logout')
    try {
      await apiClient.post('/auth/logout')
    } finally {
      clearTokens()
    }
  },

  // Token management
  async refreshToken(data: RefreshTokenRequest): Promise<TokenResponse> {
    const response = await apiClient.post<ApiResponse<TokenResponse>>('/auth/refresh', data)
    const result = response.data.data
    setTokens(result.accessToken, result.refreshToken)
    return result
  },

  // Password management
  async forgotPassword(data: ForgotPasswordRequest): Promise<void> {
    await apiClient.post('/auth/forgot-password', data)
  },

  async resetPassword(data: ResetPasswordRequest): Promise<void> {
    await apiClient.post('/auth/reset-password', data)
  },

  async changePassword(data: ChangePasswordRequest): Promise<void> {
    await apiClient.put('/auth/change-password', data)
  },

  // Profile
  async getMe(): Promise<User> {
    const response = await apiClient.get<ApiResponse<User>>('/auth/me')
    return response.data.data
  },

  // Organization switching
  async switchOrganization(data: SwitchOrganizationRequest): Promise<SwitchOrganizationResponse> {
    const response = await apiClient.post<ApiResponse<SwitchOrganizationResponse>>(
      '/auth/switch-organization',
      data
    )
    const result = response.data.data
    setTokens(result.accessToken, result.refreshToken)
    return result
  },

  // Sessions
  async getSessions(): Promise<SessionListResponse> {
    const response = await apiClient.get<ApiResponse<SessionListResponse>>('/auth/sessions')
    return response.data.data
  },

  async revokeSession(sessionId: string): Promise<void> {
    await apiClient.delete(`/auth/sessions/${sessionId}`)
  },

  // Two-factor authentication
  async setup2fa(): Promise<TwoFactorSetupResponse> {
    const response = await apiClient.post<ApiResponse<TwoFactorSetupResponse>>('/auth/2fa/setup')
    return response.data.data
  },

  async verifySetup2fa(code: string): Promise<TwoFactorVerifySetupResponse> {
    const response = await apiClient.post<ApiResponse<TwoFactorVerifySetupResponse>>(
      '/auth/2fa/verify-setup',
      { code }
    )
    return response.data.data
  },

  async disable2fa(request: { password?: string; code: string }): Promise<void> {
    await apiClient.delete('/auth/2fa', { data: request })
  },

  async login2fa(partialToken: string, code: string): Promise<TwoFactorLoginResponse> {
    const response = await apiClient.post<ApiResponse<TwoFactorLoginResponse>>(
      '/auth/2fa/login',
      { partialToken, code }
    )
    const result = response.data.data
    setTokens(result.accessToken, result.refreshToken)
    track('login', { name: '2fa' })
    return result
  },

  // OAuth
  async getOAuthProviders(): Promise<OAuthProvidersResponse> {
    const response = await apiClient.get<ApiResponse<OAuthProvidersResponse>>('/auth/oauth/providers')
    return response.data.data
  },

  async getOAuthLoginUrl(
    provider: string,
    options?: { state?: string; forceReauth?: boolean }
  ): Promise<OAuthLoginUrlResponse> {
    const params: Record<string, string | boolean> = {}
    if (options?.state) params.state = options.state
    if (options?.forceReauth) params.forceReauth = true

    const response = await apiClient.get<ApiResponse<OAuthLoginUrlResponse>>(
      `/auth/oauth/${provider}/login`,
      { params }
    )
    return response.data.data
  },

  async handleOAuthCallback(
    provider: string,
    data: OAuthCallbackRequest
  ): Promise<LoginResponse | TwoFactorRequiredResponse> {
    const response = await apiClient.post<ApiResponse<LoginResponse | TwoFactorRequiredResponse>>(
      `/auth/oauth/${provider}/callback`,
      data
    )
    const result = response.data.data

    // Store tokens if login successful (not 2FA required)
    if ('accessToken' in result) {
      setTokens(result.accessToken, result.refreshToken)
      track('login', { name: 'oauth' })
    }

    return result
  },

  async getOAuthInfo(): Promise<UserOAuthInfoResponse> {
    const response = await apiClient.get<ApiResponse<UserOAuthInfoResponse>>('/auth/oauth/info')
    return response.data.data
  },

  async getLinkedOAuthProviders(): Promise<UserOAuthProvidersResponse> {
    const response = await apiClient.get<ApiResponse<UserOAuthProvidersResponse>>(
      '/auth/oauth/providers/linked'
    )
    return response.data.data
  },

  async linkOAuthProvider(
    provider: string,
    data: OAuthCallbackRequest
  ): Promise<LinkedOAuthProviderDto> {
    const response = await apiClient.post<ApiResponse<LinkedOAuthProviderDto>>(
      `/auth/oauth/${provider}/link`,
      data
    )
    return response.data.data
  },

  async disconnectOAuth(provider: string, password: string): Promise<void> {
    await apiClient.delete(`/auth/oauth/${provider}`, {
      data: { provider, password },
    })
  },
}
