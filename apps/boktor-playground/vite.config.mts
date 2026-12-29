import { defineConfig } from 'vite';
import { reactAppConfig } from '../../tools/vite/react-app-config.mjs';

export default defineConfig(reactAppConfig({ name: 'boktor-playground', port: 4200 }));
