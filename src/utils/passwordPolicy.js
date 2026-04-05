export const PASSWORD_RULES = [
  {
    id: 'length',
    label: 'Minimum 8 characters',
    test: (value) => value.length >= 8,
  },
  {
    id: 'lower',
    label: 'At least 1 lowercase letter',
    test: (value) => /[a-z]/.test(value),
  },
  {
    id: 'upper',
    label: 'At least 1 uppercase letter',
    test: (value) => /[A-Z]/.test(value),
  },
  {
    id: 'number',
    label: 'At least 1 number',
    test: (value) => /\d/.test(value),
  },
  {
    id: 'special',
    label: 'At least 1 special character',
    test: (value) => /[^A-Za-z0-9]/.test(value),
  },
]

export function getPasswordRuleStatus(password = '') {
  return PASSWORD_RULES.map((rule) => ({
    ...rule,
    passed: rule.test(password),
  }))
}

export function isStrongPassword(password = '') {
  return PASSWORD_RULES.every((rule) => rule.test(password))
}

export const PASSWORD_POLICY_MESSAGE =
  'Password must be at least 8 characters and include uppercase, lowercase, a number, and a special character.'
