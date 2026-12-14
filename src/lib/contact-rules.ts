export interface ContactValues {
  name: string;
  email: string;
  message: string;
  consent: boolean;
}

export type ContactField = keyof ContactValues;

export const CONTACT_RULES = {
  name: { min: 2, max: 80 },
  email: { max: 200 },
  message: { min: 20, max: 2000 },
  emailPattern: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
} as const;

export const invalidContactFields = (values: ContactValues): ContactField[] => {
  const invalid: ContactField[] = [];

  if (values.name.trim().length < CONTACT_RULES.name.min) invalid.push('name');
  if (!CONTACT_RULES.emailPattern.test(values.email.trim())) invalid.push('email');
  if (values.message.trim().length < CONTACT_RULES.message.min) invalid.push('message');
  if (!values.consent) invalid.push('consent');

  return invalid;
};
