import { readJson, Tree } from '@nx/devkit';

const LINT_CONFIG = '.oxlintrc.json';
const REACT_PLUGINS = ['react', 'jsx-a11y'];
const PRODUCT_TAG = 'scope:';

interface LintOverride {
  files: string[];
  plugins?: string[];
  rules?: { '@nx/enforce-module-boundaries'?: [string, { depConstraints: { sourceTag: string }[] }] };
}

interface LintConfig {
  overrides: LintOverride[];
}

const hasReactRules = ({ plugins = [] }: LintOverride) => REACT_PLUGINS.every((plugin) => plugins.includes(plugin));

/** Each product has a `scope:` rule in the lint configuration, so the configuration is the list of products. */
export const readProducts = (tree: Tree): string[] =>
  readJson<LintConfig>(tree, LINT_CONFIG)
    .overrides.flatMap(({ rules }) => rules?.['@nx/enforce-module-boundaries']?.[1].depConstraints ?? [])
    .filter(({ sourceTag }) => sourceTag.startsWith(PRODUCT_TAG))
    .map(({ sourceTag }) => sourceTag.slice(PRODUCT_TAG.length));

const escapeForRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const listPattern = (files: string[]) => new RegExp(files.map((file) => escapeForRegExp(JSON.stringify(file))).join(',\\s*'));

/** Changes the text and not the parsed JSON, because Prettier formats a rewritten JSON file differently. */
export const addToReactRules = (tree: Tree, root: string): void => {
  const reactOverride = readJson<LintConfig>(tree, LINT_CONFIG).overrides.find(hasReactRules);
  if (!reactOverride) throw new Error(`${LINT_CONFIG} has no React rules.`);

  const text = tree.read(LINT_CONFIG, 'utf8') ?? '';
  tree.write(
    LINT_CONFIG,
    text.replace(listPattern(reactOverride.files), (list) => `${list}, ${JSON.stringify(`${root}/**`)}`),
  );
};
