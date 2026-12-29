import { activeDragTaskAtom, Task } from '@boktor-apps/nomopomo/data-access/store';
import { Over } from '@dnd-kit/core';
import { useAtomValue } from 'jotai';
import { RefObject, useEffect, useMemo, useState } from 'react';

type PlaceholderPositionProps = {
  activeTask?: Task;
  overlayRef: RefObject<HTMLDivElement>;
  over: Over | null;
};

export const useTaskPlaceholderPosition = ({ overlayRef, over }: PlaceholderPositionProps) => {
  const [placeholderPosition, setPlaceholderPosition] = useState<{
    taskId: string;
    position: 'above' | 'below';
  } | null>(() => null);
  const activeTask = useAtomValue(activeDragTaskAtom);

  useMemo(() => {
    if (!activeTask) {
      setPlaceholderPosition(null);
    }
  }, [activeTask]);

  useEffect(() => {
    if (!activeTask || !overlayRef.current) return;

    let animationFrameId: number;
    let isThrottled = false;

    const updatePlaceholder = () => {
      isThrottled = false;
      if (!over?.id || over.id === activeTask.id) {
        setPlaceholderPosition(null);
        return;
      }
      if (!overlayRef.current) return;

      const isBelowTask = overlayRef.current.getBoundingClientRect().top > over.rect.top;
      setPlaceholderPosition({
        taskId: String(over.id),
        position: isBelowTask ? 'below' : 'above',
      });
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (isThrottled) return;
      animationFrameId = window.requestAnimationFrame(updatePlaceholder);
      isThrottled = true;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, [activeTask, over, overlayRef]);

  return { placeholderPosition };
};
