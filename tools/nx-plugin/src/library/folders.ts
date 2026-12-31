export type Runtime = 'web' | 'node' | 'agnostic';

interface FolderRules {
  type: string;
  defaultRuntime: Runtime;
  starters: Partial<Record<Runtime, string>>;
}

/** The rules for each folder of a product. `starters` has the starter code for each runtime that the folder permits. */
export const FOLDERS = {
  features: { type: 'feature', defaultRuntime: 'web', starters: { web: 'feature', node: 'function' } },
  ui: { type: 'ui', defaultRuntime: 'web', starters: { web: 'ui' } },
  'data-access': {
    type: 'data-access',
    defaultRuntime: 'web',
    starters: { web: 'client', node: 'client', agnostic: 'client' },
  },
  utils: { type: 'util', defaultRuntime: 'agnostic', starters: { web: 'function', node: 'function', agnostic: 'function' } },
  types: { type: 'types', defaultRuntime: 'agnostic', starters: { web: 'types', node: 'types', agnostic: 'types' } },
  infra: { type: 'infra', defaultRuntime: 'node', starters: { node: 'infra' } },
} satisfies Record<string, FolderRules>;

export type Folder = keyof typeof FOLDERS;

export const isFolder = (folder: string): folder is Folder => Object.keys(FOLDERS).includes(folder);

export const selectRuntime = (folder: Folder, requested?: Runtime): { runtime: Runtime; starter: string } => {
  const { defaultRuntime, starters }: FolderRules = FOLDERS[folder];
  const runtime = requested ?? defaultRuntime;
  const starter = starters[runtime];
  if (!starter) {
    throw new Error(`A library in "${folder}" cannot have the runtime "${runtime}". Use one of: ${Object.keys(starters).join(', ')}.`);
  }

  return { runtime, starter };
};
