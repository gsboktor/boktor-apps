type ClassName<State> = string | ((state: State) => string | undefined) | undefined;

type Style = (options: { className?: string }) => string | undefined;

/** Adds the classes of the consumer to a style. Base UI also accepts a function that gets the state of the element. */
export const withClassName = <State>(style: Style, className: ClassName<State>): ClassName<State> =>
  typeof className === 'function' ? (state) => style({ className: className(state) }) : style({ className });
