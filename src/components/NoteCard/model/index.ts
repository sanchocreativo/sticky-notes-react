import type { Note, UpdateNotePayload } from '../../../models/note';

export interface NoteCardProps {
  note: Note;
  onUpdate: (id: string, payload: UpdateNotePayload) => void;
  onBringToFront: (id: string) => void;
  onDragStart: (e: React.MouseEvent, noteId: string, x: number, y: number) => void;
  onResizeStart: (e: React.MouseEvent, noteId: string, w: number, h: number) => void;
  isDragging: boolean;
  isOverTrash: boolean;
}
