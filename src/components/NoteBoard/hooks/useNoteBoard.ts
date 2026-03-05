import { useState, useCallback, useRef } from 'react';
import type { Rect } from '../../../models/note';
import { useDrag } from '../../../hooks/useDrag';
import { useResize } from '../../../hooks/useResize';
import { useTrash } from '../../../hooks/useTrash';
import type { NoteBoardProps } from '../model';

// Encapsulates all interaction logic for the board canvas:
// drag-to-move, drag-to-resize, trash detection, and board-click-to-add.
export function useNoteBoard({ notes, onUpdate, onRemove, onBringToFront, onAddNote }: NoteBoardProps) {
  const [draggingNoteId, setDraggingNoteId] = useState<string | null>(null);
  const [resizingNote, setResizingNote] = useState<{ id: string; width: number; height: number } | null>(null);

  const boardRef = useRef<HTMLDivElement>(null);
  // Tracks live board-relative position during drag for trash hit-testing
  const livePosition = useRef<{ x: number; y: number } | null>(null);

  const { trashRef, isOverTrash, checkOverTrash, resetTrash } = useTrash();

  const getNoteRect = useCallback((noteId: string, x: number, y: number): Rect => {
    const note = notes.find((n) => n.id === noteId);
    const boardRect = boardRef.current?.getBoundingClientRect();
    return {
      x: x + (boardRect?.left ?? 0),
      y: y + (boardRect?.top ?? 0),
      width: note?.width ?? 220,
      height: note?.height ?? 240,
    };
  }, [notes]);

  const { startDrag } = useDrag({
    onDragStart: (noteId) => {
      setDraggingNoteId(noteId);
      onBringToFront(noteId);
    },
    onDragMove: (noteId, x, y) => {
      livePosition.current = { x, y };
      onUpdate(noteId, { x, y });
      checkOverTrash(getNoteRect(noteId, x, y));
    },
    onDragEnd: (noteId, x, y) => {
      if (checkOverTrash(getNoteRect(noteId, x, y))) {
        onRemove(noteId);
      } else {
        onUpdate(noteId, { x, y });
      }
      setDraggingNoteId(null);
      livePosition.current = null;
      resetTrash();
    },
  });

  const { startResize } = useResize({
    // Live update without API call on every pixel; persist only on mouseup
    onResizeMove: (noteId, width, height) => {
      setResizingNote({ id: noteId, width, height });
      onUpdate(noteId, { width, height });
    },
    onResizeEnd: (noteId, width, height) => {
      onUpdate(noteId, { width, height });
      setResizingNote(null);
    },
  });

  const handleBoardMouseDown = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.target !== e.currentTarget) return;
      const rect = e.currentTarget.getBoundingClientRect();
      onAddNote(e.clientX - rect.left, e.clientY - rect.top);
    },
    [onAddNote]
  );

  const sortedNotes = [...notes].sort((a, b) => a.zIndex - b.zIndex);

  return {
    boardRef,
    trashRef,
    draggingNoteId,
    isOverTrash,
    resizingNote,
    sortedNotes,
    startDrag,
    startResize,
    handleBoardMouseDown,
  };
}
