import { isWebApp } from './web-app';

describe('isWebApp', () => {
  it.each([
    [['scope:shop', 'type:app', 'runtime:web'], true],
    [['type:app', 'runtime:node'], false],
    [['type:ui', 'runtime:web'], false],
    [undefined, false],
  ])('gives the correct answer for the tags %j', (tags, expected) => {
    expect(isWebApp(tags)).toBe(expected);
  });
});
