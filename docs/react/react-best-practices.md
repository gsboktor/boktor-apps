# React best practices

These rules apply to every React component, hook and provider. The repository uses React 18, without the React compiler, so memoization
is manual.

- Types, file size and errors: `.claude/rules/typescript.md`
- Accessibility and shared elements: `.claude/rules/ui.md`
- Tests: `.claude/rules/testing.md`

## Component shape

A component reads its props, calls hooks and returns JSX. State, calculations and handlers live in custom hooks.

```tsx
type OrderListProps = {
  orders: readonly Order[];
  onSelect: (id: Order['id']) => void;
};

export const OrderList = memo(function OrderList({ orders, onSelect }: OrderListProps) {
  const { query, visibleOrders, changeQuery } = useOrderFilter(orders);

  return (
    <section aria-label="Orders">
      <SearchField label="Search orders" value={query} onChange={changeQuery} />
      <ul>
        {visibleOrders.map((order) => (
          <OrderRow key={order.id} order={order} onSelect={onSelect} />
        ))}
      </ul>
    </section>
  );
});
```

- Write one exported component in each file. Give the file the name of the component.
- Define components, styled elements and constants at module level. A component that is defined inside another component loses its
  state on every render.
- Keep rendering pure. Do not read or write a ref, change a prop, or start a side effect during a render.
- Return early for the loading, error and empty states. Then the main JSX has no nested conditions.
- Convert a number to a boolean before `&&`: `items.length > 0 && <List />`. Without this, React shows `0`.

## Composition

- Pass content through `children` or named slots (`header`, `actions`). Prefer this to a component with many options.
- Replace a group of boolean props with one union: `variant: 'primary' | 'danger'`.
- When a component only forwards a prop, change the composition: let the parent create the child element and pass it down.
- For parts that share state, such as tabs, use compound components with a small context.
- Separate the two jobs: a `feature` connects state to components, and a `ui` component shows props.

## Types

- Name the props type `<Component>Props`. Do not use `React.FC`.
- Extend the native props when a component wraps an element: `ComponentPropsWithoutRef<'button'> & { isLoading: boolean }`.
- Use a union for props that depend on each other, so that a wrong combination does not compile:
  ```ts
  type BannerProps = { kind: 'info' } | { kind: 'error'; onRetry: () => void };
  ```
- Declare the return type of each exported hook. Return an object with names, or a `readonly` tuple for two values.
- Give a type to `useState`, `useRef` and `createContext` when the initial value does not show it: `useState<Order | null>(null)`.
- Type events by their element: `ChangeEvent<HTMLInputElement>`.
- Use `forwardRef<Element, Props>` for a component that accepts a ref.

## State

- Put state in a custom hook with the name of its purpose, such as `useOrderFilter`. The hook returns values and actions
  (`changeQuery`), not raw setters. `CLAUDE.md` tells you if the hook belongs in `ui` or in `data-access`.
- Store the minimum. Calculate every value that comes from props or other state.
- Keep state in the lowest component that needs it. State that is too high renders too much.
- Put state that changes together in one `useReducer`, with a union of actions. Do not use many related booleans.
- Use the updater form when the next value needs the previous one: `setCount((count) => count + 1)`.
- Pass a function to `useState` when the initial value is expensive: `useState(() => parseSavedOrders())`.
- To reset the state of a component, change its `key`.
- Keep filters, tabs and page numbers that a user can share or reload in the URL.

## Memoization

Memoize by default in these cases:

| Case                                                              | Use                        |
| ----------------------------------------------------------------- | -------------------------- |
| A component that gets props                                       | `memo`                     |
| A calculation over a collection, or other expensive work          | `useMemo`                  |
| An object or array that goes to a memoized child, or to a context | `useMemo`                  |
| A function that goes to a memoized child, a context or a hook     | `useCallback`              |
| A value that never changes                                        | A constant at module level |

- `memo` works only when every prop is stable. One inline object, array or function makes it useless, so memoize the props too.
- `children` is a new value on each render. Do not wrap a component in `memo` if its parent passes JSX to it.
- Pass a stable handler and an id to a list row (`onSelect`, `order.id`). Do not create one function for each row.
- Do not memoize a primitive value from a cheap expression, such as `` `${first} ${last}` ``. The hook costs more than the work.
- List every dependency. If a dependency changes too often, move the state or the function; do not remove the dependency.
- Memoization makes code faster, never correct. The component must still work without it.

## Effects

Avoid `useEffect`. Use it only to synchronize React with something outside React:

- an external system, such as a socket, a timer, a media player or a library that is not React
- a listener on `window`, `document` or a DOM element, including observers
- a layout measurement or a rich interaction, such as a canvas, focus or an animation

For everything else, there is a better tool:

| Instead of an effect that ...           | Do this                                                |
| --------------------------------------- | ------------------------------------------------------ |
| calculates state from props or state    | Calculate it during the render, with `useMemo` if slow |
| reacts to a click, a change or a submit | Do the work in the event handler                       |
| resets state when a prop changes        | Change the `key`                                       |
| tells the parent about new state        | Call the callback in the same event handler            |
| subscribes to a store outside React     | `useSyncExternalStore`                                 |
| loads data                              | A hook in `data-access` that handles races and errors  |
| starts another effect by setting state  | Do all the work in one event handler or reducer        |

When you need an effect:

- Put it in a custom hook with a clear name, such as `useWindowSize`. A component does not contain an effect.
- Give each effect one purpose, and return a cleanup function. Strict Mode runs each effect two times in development, and both runs
  must work.
- Use `useLayoutEffect` only to measure or change the layout before the browser paints.
- Cancel old work in the cleanup: remove the listener, clear the timer, or call `abort()`.

```ts
export function useWindowListener<K extends keyof WindowEventMap>(type: K, onEvent: (event: WindowEventMap[K]) => void): void {
  useEffect(() => {
    window.addEventListener(type, onEvent);
    return () => window.removeEventListener(type, onEvent);
  }, [type, onEvent]);
}
```

## Refs

- Use a ref for a DOM element, or for a value that the screen does not show, such as a timer id.
- Read and write a ref only in an event handler or an effect.

## Context and providers

- Use a context for values that change rarely and that many levels need. For values that change often, use the state library of the
  product.
- Put the provider and its hook in one file, and export only those two. The hook throws an error when the provider is missing. Do not
  use a default value that does nothing, because it hides the error.
- Memoize the context value. If some components need only the actions, use one context for the state and one for the actions.
- Put a provider around the smallest part of the tree that needs it.

```tsx
type Theme = 'light' | 'dark';
type ThemeContextValue = { theme: Theme; toggleTheme: () => void };

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  const toggleTheme = useCallback(() => setTheme((current) => (current === 'light' ? 'dark' : 'light')), []);
  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const value = useContext(ThemeContext);
  if (!value) throw new Error('useTheme needs a ThemeProvider above it');
  return value;
}
```

## Lists, loading and errors

- Use an id from the data as the `key`. Do not use a random value. Use the index only for a list that never changes.
- Show only the visible rows of a list with hundreds of items.
- Load each route and each large, rarely used component with `React.lazy`, inside a `Suspense` boundary.
- Put an error boundary around each route, so that one error does not remove the whole page.
- When typing or clicking feels slow because of a large update, use `useDeferredValue` or `useTransition`.

## Before you finish

1. Each prop, hook result and context has an explicit type.
2. State and effects are in custom hooks, and each effect is in the list of permitted uses.
3. Each component with props uses `memo`, or its parent passes JSX to it.
4. `bun run lint` shows no `react/exhaustive-deps` or `react/rules-of-hooks` message for your files.
