export const DEMO_EMAIL = 'admin@alpay.al';
export const DEMO_PASSWORD = 'alpay123';

export function isDemoLogin(email: string, password: string) {
  return email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD;
}
