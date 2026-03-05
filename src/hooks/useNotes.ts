import { useState, useEffect, useCallback } from 'react';
import type { Note, CreateNotePayload, UpdateNotePayload } from '../models/note';
import * as api from '../api/notesApi';

interface UseNotesReturn {
  notes: Note[];
  isLoading: boolean;
  error: string | null;
  addNote: (payload: CreateNotePayload) => Promise<void>;
  updateNote: (id: string, payload: UpdateNotePayload) => Promise<void>;
  removeNote: (id: string) => Promise<void>;
  bringToFront: (id: string) => Promise<void>;
}

export function useNotes(): UseNotesReturn {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.getNotes()
      .then(setNotes)
      .catch((e: unknown) => setError(e instanceof Error ? e.message : 'Unknown error'))
      .finally(() => setIsLoading(false));
  }, []);

  // Applies an optimistic update immediately, persists in background,
  // and rolls back to the previous state if the API call fails.
  const optimisticUpdate = useCallback(
    async (
      optimisticFn: (prev: Note[]) => Note[],
      apiFn: () => Promise<Note | void>,
      rollbackFn?: (prev: Note[]) => Note[]
    ) => {
      let snapshot: Note[] = [];
      setNotes((prev) => {
        snapshot = prev;
        return optimisticFn(prev);
      });
      try {
        await apiFn();
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Unknown error');
        if (rollbackFn) setNotes(rollbackFn(snapshot));
      }
    },
    []
  );

  // Creation waits for the API response to get the server-assigned id and createdAt
  const addNote = useCallback(async (payload: CreateNotePayload) => {
    try {
      const created = await api.createNote(payload);
      setNotes((prev) => [...prev, created]);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unknown error');
    }
  }, []);

  const updateNote = useCallback(
    async (id: string, payload: UpdateNotePayload) => {
      await optimisticUpdate(
        (prev) => prev.map((n) => (n.id === id ? { ...n, ...payload } : n)),
        () => api.updateNote(id, payload)
      );
    },
    [optimisticUpdate]
  );

  const removeNote = useCallback(
    async (id: string) => {
      let removed: Note | undefined;
      await optimisticUpdate(
        (prev) => {
          removed = prev.find((n) => n.id === id);
          return prev.filter((n) => n.id !== id);
        },
        () => api.deleteNote(id),
        (prev) => (removed ? [...prev, removed] : prev)
      );
    },
    [optimisticUpdate]
  );

  const bringToFront = useCallback(
    async (id: string) => {
      await optimisticUpdate(
        (prev) => {
          const maxZ = prev.reduce((m, n) => Math.max(m, n.zIndex), 0);
          return prev.map((n) => (n.id === id ? { ...n, zIndex: maxZ + 1 } : n));
        },
        () => api.bringNoteToFront(id)
      );
    },
    [optimisticUpdate]
  );

  return { notes, isLoading, error, addNote, updateNote, removeNote, bringToFront };
}
