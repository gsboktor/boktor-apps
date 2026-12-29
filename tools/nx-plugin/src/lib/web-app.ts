const WEB_APP_TAGS = ['type:app', 'runtime:web'];

export const isWebApp = (tags: readonly string[] = []): boolean => WEB_APP_TAGS.every((tag) => tags.includes(tag));
