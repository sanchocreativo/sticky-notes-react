import { useRef, useCallback } from 'react';

interface DragState {
  noteId: string;
  startMouseX: number;
  startMouseY: number;
  startNoteX: number;
  startNoteY: number;
}

interface UseDragOptions {
  onDragStart?: (noteId: string) => void;
  onDragMove: (noteId: string, x: number, y: number) => void;
  onDragEnd: (noteId: string, x: number, y: number) => void;
}

export function useDrag({ onDragStart, onDragMove, onDragEnd }: UseDragOptions) {
  const dragState = useRef<DragState | null>(null);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!dragState.current) return;
      const { noteId, startMouseX, startMouseY, startNoteX, startNoteY } = dragState.current;
      const newX = Math.max(0, startNoteX + (e.clientX - startMouseX));
      const newY = Math.max(0, startNoteY + (e.clientY - startMouseY));
      onDragMove(noteId, newX, newY);
    },
    [onDragMove]
  );

  const handleMouseUp = useCallback(
    (e: MouseEvent) => {
      if (!dragState.current) return;
      const { noteId, startMouseX, startMouseY, startNoteX, startNoteY } = dragState.current;
      const newX = Math.max(0, startNoteX + (e.clientX - startMouseX));
      const newY = Math.max(0, startNoteY + (e.clientY - startMouseY));
      onDragEnd(noteId, newX, newY);
      dragState.current = null;
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    },
    [onDragEnd, handleMouseMove]
  );

  // Called from a note header's onMouseDown. Attaches listeners to window so
  // the drag continues even if the cursor leaves the note element.
  const startDrag = useCallback(
    (e: React.MouseEvent, noteId: string, currentX: number, currentY: number) => {
      if (e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();

      dragState.current = {
        noteId,
        startMouseX: e.clientX,
        startMouseY: e.clientY,
        startNoteX: currentX,
        startNoteY: currentY,
      };

      onDragStart?.(noteId);
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    },
    [onDragStart, handleMouseMove, handleMouseUp]
  );

  return { startDrag };
}
