import type { HtmlTagDescriptor, Plugin } from 'vite';

const LATIN_FONT_FILE = /-latin-wght-normal-[^/]+\.woff2$/;

const preloadTag = (fileName: string): HtmlTagDescriptor => ({
  tag: 'link',
  attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `/${fileName}`, crossorigin: true },
  injectTo: 'head',
});

/**
 * Loads the Latin file of a Fontsource variable font together with the CSS. Without this, the browser finds the font only after
 * React shows the page, and the text first appears in a different font.
 */
export const preloadFont = (): Plugin => ({
  name: 'preload-font',
  apply: 'build',
  transformIndexHtml: (_html, { bundle = {} }) =>
    Object.keys(bundle)
      .filter((fileName) => LATIN_FONT_FILE.test(fileName))
      .map(preloadTag),
});
