import { CitizenAccount } from '../types';

const PROTOTYPE_LOCAL_SALT = 'sevapath_local_proto_v1:';

/**
 * Deterministic browser-only digest used strictly for hackathon prototype accounts
 * stored in localStorage. Not intended as production-grade password cryptography.
 */
export function hashLocalPrototypePassword(password: string): string {
  const input = `${PROTOTYPE_LOCAL_SALT}${password}`;
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < input.length; i++) {
    const c = input.charCodeAt(i);
    h1 ^= c;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= c + i;
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  const part1 = (h1 >>> 0).toString(16).padStart(8, '0');
  const part2 = (h2 >>> 0).toString(16).padStart(8, '0');
  return `proto_${part1}${part2}`;
}

export function verifyLocalPrototypePassword(password: string, storedHash?: string): boolean {
  if (!storedHash) return false;
  return hashLocalPrototypePassword(password) === storedHash;
}

export function normalizeIdentifier(val: string): string {
  return val.trim().toLowerCase();
}

export function findAccountByIdentifier(
  accounts: CitizenAccount[],
  identifier: string
): CitizenAccount | undefined {
  const clean = normalizeIdentifier(identifier);
  if (!clean) return undefined;
  return accounts.find((acc) => {
    const emailMatch = acc.email && normalizeIdentifier(acc.email) === clean;
    const usernameMatch = acc.username && normalizeIdentifier(acc.username) === clean;
    const labelMatch = normalizeIdentifier(acc.label) === clean;
    return Boolean(emailMatch || usernameMatch || labelMatch);
  });
}

export interface RegistrationValidationResult {
  valid: boolean;
  error?: string;
}

export function validateRegistrationInput(params: {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  existingAccounts: CitizenAccount[];
}): RegistrationValidationResult {
  const name = params.fullName.trim();
  const email = normalizeIdentifier(params.email);

  if (name.length < 2) {
    return { valid: false, error: 'Please enter your full name (at least 2 characters).' };
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  if (params.password.length < 4) {
    return { valid: false, error: 'Password must be at least 4 characters long for this local workspace.' };
  }
  if (params.password !== params.confirmPassword) {
    return { valid: false, error: 'Password and Confirm Password do not match.' };
  }
  const duplicate = params.existingAccounts.some(
    (acc) => acc.email && normalizeIdentifier(acc.email) === email
  );
  if (duplicate) {
    return {
      valid: false,
      error: 'An account with this email already exists locally. Please use Login instead.',
    };
  }
  return { valid: true };
}
