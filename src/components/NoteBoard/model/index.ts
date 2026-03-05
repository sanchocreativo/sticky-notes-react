import type { Note, UpdateNotePayload } from '../../../models/note';

export interface NoteBoardProps {
  notes: Note[];
  onUpdate: (id: string, payload: UpdateNotePayload) => void;
  onRemove: (id: string) => void;
  onBringToFront: (id: string) => void;
  onAddNote: (x: number, y: number) => void;
}
