import { TranslationKey } from './translations';

const AUTH_ERRORS: Record<string, TranslationKey> = {
  'auth/invalid-credential': 'auth.invalidCredential',
  'auth/user-not-found': 'auth.invalidCredential',
  'auth/wrong-password': 'auth.invalidCredential',
  'auth/invalid-email': 'auth.invalidEmail',
  'auth/missing-email': 'auth.invalidEmail',
  'auth/missing-password': 'auth.missingPassword',
  'auth/email-already-in-use': 'auth.emailInUse',
  'auth/weak-password': 'auth.weakPassword',
  'auth/too-many-requests': 'auth.tooManyRequests',
  'auth/network-request-failed': 'auth.network',
};

// Firebase error messages are English only, so they are translated by code.
export function getAuthErrorKey(error: unknown): TranslationKey {
  const code = (error as { code?: string } | null)?.code ?? '';
  return AUTH_ERRORS[code] ?? 'auth.unknown';
}
