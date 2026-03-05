import type { Note, UpdateNotePayload } from '../../../models/note';

export interface UseBoardPageReturn {
  notes: Note[];
  isLoading: boolean;
  error: string | null;
  handleAddNote: (x?: number, y?: number) => Promise<void>;
  updateNote: (id: string, payload: UpdateNotePayload) => Promise<void>;
  removeNote: (id: string) => Promise<void>;
  bringToFront: (id: string) => Promise<void>;
}
