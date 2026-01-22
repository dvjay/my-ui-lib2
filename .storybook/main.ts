import type { StorybookConfig } from '@storybook/react-webpack5';

const config: StorybookConfig = {
  framework: {
    name: '@storybook/react-webpack5',
    options: {},
  },

  stories: [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],

  addons: [
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
  ],

  core: {
    builder: '@storybook/builder-webpack5',
  },

  typescript: {
    reactDocgen: 'react-docgen-typescript',
  },

  // <-- Add your custom webpack config here
  webpackFinal: async (config) => {
    // Add ts-loader for TypeScript files
    config.module?.rules?.push({
      test: /\.(ts|tsx)$/,
      exclude: /node_modules/,
      use: [
        {
          loader: 'ts-loader',
          options: {
            transpileOnly: true,
          },
        },
      ],
    });

    // Make sure Webpack resolves .ts/.tsx files
    config.resolve!.extensions!.push('.ts', '.tsx');

    return config;
  },
};

export default config;

