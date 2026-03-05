import { useCallback } from 'react';
import { useNotes } from '../../../hooks/useNotes';
import { NOTE_COLORS } from '../../../models/note';
import type { CreateNotePayload } from '../../../models/note';
import { findFreePosition } from '../../../utils/findFreePosition';
import type { UseBoardPageReturn } from '../model';

export function useBoardPage(): UseBoardPageReturn {
  const { notes, isLoading, error, addNote, updateNote, removeNote, bringToFront } = useNotes();

  // When called from the + button, find a free spot automatically.
  // When called from a board click, use the clicked position directly.
  const handleAddNote = useCallback(
    async (x?: number, y?: number) => {
      const color = NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)];
      const pos = (x !== undefined && y !== undefined)
        ? { x, y }
        : findFreePosition(notes);
      const payload: CreateNotePayload = {
        title: 'New Note',
        content: '',
        color,
        x: pos.x,
        y: pos.y,
        width: 220,
        height: 240,
      };
      await addNote(payload);
    },
    [addNote, notes]
  );

  return { notes, isLoading, error, handleAddNote, updateNote, removeNote, bringToFront };
}
