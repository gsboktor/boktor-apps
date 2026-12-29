import { basename } from 'node:path';
import type { PluginOption } from 'vite';
import svgr from 'vite-plugin-svgr';

const SVG_FILE = /\.svg$/;

/** Adds the file URL as the default export, because `vite-plugin-svgr` exports only the component. */
const svgUrlExport = (): PluginOption => ({
  name: 'svg-url-export',
  transform: {
    filter: { id: SVG_FILE },
    handler: (code, id) => ({ code: `${code}\nexport { default } from './${basename(id)}?url';`, map: null }),
  },
});

/** Makes each SVG import give the component as `ReactComponent` and the file URL as the default export. */
export const svgComponents = (): PluginOption => [
  svgr({ include: SVG_FILE, svgrOptions: { exportType: 'named', svgo: false, titleProp: true, ref: true } }),
  svgUrlExport(),
];
