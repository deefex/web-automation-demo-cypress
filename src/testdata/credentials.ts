export const credentials = {
  valid: {
    username: 'tomsmith',
    password: 'SuperSecretPassword!'
  },
  invalid: {
    username: 'wrong-user',
    password: 'wrong-password'
  }
} as const;
