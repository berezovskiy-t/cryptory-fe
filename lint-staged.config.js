export default {
  'src/**/*.{js,jsx,ts,tsx}': [
    'prettier --write',
    'eslint --fix',
    () => 'npm run type-check',
  ],
}
