import { useCallback } from 'react';
import { useNotes } from '../hooks/useNotes';
import { NoteBoard } from '../components/NoteBoard';
import { LoadingScreen } from '../components/LoadingScreen';
import { ErrorScreen } from '../components/ErrorScreen';
import { NOTE_COLORS } from '../models/note';
import type { CreateNotePayload } from '../models/note';
import { findFreePosition } from '../utils/findFreePosition';
import theme from '../theme';
import { NoteIcon, PlusIcon } from '../components/Icons';

export function BoardPage() {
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

  if (isLoading) return <LoadingScreen message="Loading notes..." />;
  if (error) return <ErrorScreen message={error} />;

  return (
    <div className="w-screen h-screen overflow-hidden bg-board font-sans relative">
      <header className="absolute top-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 bg-white/90 backdrop-blur-sm rounded-full shadow-md px-5 py-2.5 pointer-events-auto">
        <div className="flex items-center gap-2">
          <div
            className="w-6 h-6 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: theme.palette.primary.light }}
          >
            <NoteIcon size={14} stroke={theme.palette.primary.accent} />
          </div>
          <span className="font-bold text-sm text-gray-800">Sticky Notes</span>
        </div>
        <div className="w-px h-4 bg-gray-200" />
        <span className="text-xs text-gray-400 font-medium">{notes.length} note{notes.length !== 1 ? 's' : ''}</span>
        <button
          onClick={() => handleAddNote()}
          className="w-8 h-8 bg-primary hover:bg-primary-hover text-white rounded-full flex items-center justify-center transition-colors shadow-sm"
          aria-label="Add new note"
        >
          <PlusIcon size={16} />
        </button>
      </header>

      {notes.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
          <div className="text-center select-none">
            <p className="text-gray-300 text-2xl font-bold mb-2">Click anywhere to add a note</p>
            <p className="text-gray-200 text-sm">or use the + button above</p>
          </div>
        </div>
      )}

      <NoteBoard
        notes={notes}
        onUpdate={updateNote}
        onRemove={removeNote}
        onBringToFront={bringToFront}
        onAddNote={handleAddNote}
      />
    </div>
  );
}
