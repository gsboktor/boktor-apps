const DIRECTIVE =
  /^\s*(?:(?:oxlint|eslint)-(?:disable|enable)|@ts-|prettier-ignore|istanbul |@jest-environment|webpack[A-Z]\w*:)|^\/\s*<reference/;
const MESSAGE =
  'Remove this comment and make the code explain itself. As a last resort, write a JSDoc at the top of the file or directly above the function.';

const CSS_TAG = /^(?:styled|css|keyframes|createGlobalStyle)\b/;
const CSS_COMMENT = /\/\*[\s\S]*?\*\/|(?<=^|\s)\/\/[^\n]*/g;

const isFunction = (node) => node?.type === 'ArrowFunctionExpression' || node?.type === 'FunctionExpression';
const isJsdoc = ({ type, value }) => type === 'Block' && value.startsWith('*');
const findNextCode = (text, offset) => offset + /^(?:\s|\/\*[\s\S]*?\*\/)*/.exec(text.slice(offset))[0].length;

const noInlineComments = {
  meta: { type: 'suggestion', schema: [] },
  create(context) {
    const documentable = new Set();
    const allow = (node) => documentable.add(node.range[0]);

    return {
      FunctionDeclaration: allow,
      MethodDefinition: allow,
      VariableDeclaration: (node) => node.declarations.some(({ init }) => isFunction(init)) && allow(node),
      Property: (node) => isFunction(node.value) && allow(node),
      PropertyDefinition: (node) => isFunction(node.value) && allow(node),
      TaggedTemplateExpression({ tag, quasi }) {
        const { text } = context.sourceCode;
        if (!CSS_TAG.test(text.slice(...tag.range))) return;

        for (const { index } of text.slice(...quasi.range).matchAll(CSS_COMMENT)) {
          context.report({ loc: context.sourceCode.getLocFromIndex(quasi.range[0] + index), message: MESSAGE });
        }
      },
      'Program:exit'(program) {
        const { text } = context.sourceCode;
        const firstStatement = program.body[0]?.range[0] ?? text.length;
        program.body.forEach(allow);

        const isPermitted = (comment) =>
          comment.type === 'Shebang' ||
          DIRECTIVE.test(comment.value) ||
          (isJsdoc(comment) && (comment.range[1] <= firstStatement || documentable.has(findNextCode(text, comment.range[1]))));

        context.sourceCode
          .getAllComments()
          .filter((comment) => !isPermitted(comment))
          .forEach((comment) => context.report({ loc: comment.loc, message: MESSAGE }));
      },
    };
  },
};

export default { meta: { name: 'comments' }, rules: { 'no-inline-comments': noInlineComments } };
