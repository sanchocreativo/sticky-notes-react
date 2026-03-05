import { useRef, useCallback } from 'react';

const MIN_WIDTH = 180;
const MIN_HEIGHT = 160;

interface ResizeState {
  noteId: string;
  startMouseX: number;
  startMouseY: number;
  startWidth: number;
  startHeight: number;
}

interface UseResizeOptions {
  onResizeMove: (noteId: string, width: number, height: number) => void;
  onResizeEnd: (noteId: string, width: number, height: number) => void;
}

export function useResize({ onResizeMove, onResizeEnd }: UseResizeOptions) {
  const resizeState = useRef<ResizeState | null>(null);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!resizeState.current) return;
      const { noteId, startMouseX, startMouseY, startWidth, startHeight } = resizeState.current;
      const newWidth = Math.max(MIN_WIDTH, startWidth + (e.clientX - startMouseX));
      const newHeight = Math.max(MIN_HEIGHT, startHeight + (e.clientY - startMouseY));
      onResizeMove(noteId, newWidth, newHeight);
    },
    [onResizeMove]
  );

  const handleMouseUp = useCallback(
    (e: MouseEvent) => {
      if (!resizeState.current) return;
      const { noteId, startMouseX, startMouseY, startWidth, startHeight } = resizeState.current;
      const newWidth = Math.max(MIN_WIDTH, startWidth + (e.clientX - startMouseX));
      const newHeight = Math.max(MIN_HEIGHT, startHeight + (e.clientY - startMouseY));
      onResizeEnd(noteId, newWidth, newHeight);
      resizeState.current = null;
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    },
    [onResizeEnd, handleMouseMove]
  );

  // Called from a note's resize handle onMouseDown. Separates resize from drag
  // by stopping event propagation so both can coexist.
  const startResize = useCallback(
    (
      e: React.MouseEvent,
      noteId: string,
      currentWidth: number,
      currentHeight: number
    ) => {
      if (e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();

      resizeState.current = {
        noteId,
        startMouseX: e.clientX,
        startMouseY: e.clientY,
        startWidth: currentWidth,
        startHeight: currentHeight,
      };

      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    },
    [handleMouseMove, handleMouseUp]
  );

  return { startResize };
}
