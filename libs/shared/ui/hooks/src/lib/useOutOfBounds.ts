import { RefObject, useEffect, useRef } from 'react';

export const useOutOfBounds = (ref: RefObject<HTMLElement>, onOutOfBounds: () => void) => {
  const callbackFn = useRef<() => void>();

  callbackFn.current = onOutOfBounds;

  useEffect(() => {
    const handleMouseDown = (ev: MouseEvent) => {
      const isInside = ev.target instanceof Node && ref.current?.contains(ev.target);
      if (ref && !isInside) {
        callbackFn.current?.();
      }
    };
    document.addEventListener('mousedown', handleMouseDown);
    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
    };
  }, [ref]);
};
