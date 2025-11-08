export const STORAGE_KEYS = {
  TOKEN: '@rukkor_auth_token',
  REFRESH_TOKEN: '@rukkor_refresh_token',
  USER: '@rukkor_user',
};

export const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const OTP_LENGTH = 6;