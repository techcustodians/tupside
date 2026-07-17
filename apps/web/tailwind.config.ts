import type { Config } from 'tailwindcss';

import uiPreset from '../../packages/ui/tailwind.config.js';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}', '../../packages/ui/src/**/*.{ts,tsx}'],
  presets: [uiPreset],
};

export default config;
