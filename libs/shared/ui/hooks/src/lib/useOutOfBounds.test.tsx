import { fireEvent, render, screen } from '@testing-library/react';
import { useRef } from 'react';
import { useOutOfBounds } from './useOutOfBounds';

const Panel = ({ onOutOfBounds }: { onOutOfBounds: () => void }) => {
  const ref = useRef<HTMLDivElement>(null);
  useOutOfBounds(ref, onOutOfBounds);

  return (
    <>
      <div ref={ref}>
        <button>inside</button>
      </div>
      <button>outside</button>
    </>
  );
};

describe('useOutOfBounds', () => {
  test('calls the callback only for a mouse press outside the element', () => {
    const onOutOfBounds = jest.fn();
    render(<Panel onOutOfBounds={onOutOfBounds} />);

    fireEvent.mouseDown(screen.getByRole('button', { name: 'inside' }));
    expect(onOutOfBounds).not.toHaveBeenCalled();

    fireEvent.mouseDown(screen.getByRole('button', { name: 'outside' }));
    expect(onOutOfBounds).toHaveBeenCalledTimes(1);
  });

  test('stops listening after the component unmounts', () => {
    const onOutOfBounds = jest.fn();
    const { unmount } = render(<Panel onOutOfBounds={onOutOfBounds} />);
    unmount();

    fireEvent.mouseDown(document.body);
    expect(onOutOfBounds).not.toHaveBeenCalled();
  });
});
