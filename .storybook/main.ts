import { defineMain } from '@storybook/angular-vite/node';

export default defineMain({
  stories: [{ directory: '../src/app', titlePrefix: 'Relief OS', files: '**/*.stories.ts' }],
  addons: [
    '@chromatic-com/storybook',
    '@storybook/addon-vitest',
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
  ],
  framework: '@storybook/angular-vite',
});
