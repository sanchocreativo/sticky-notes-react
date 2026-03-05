export type NoteColor = '#D9D0F8' | '#F5EABC' | '#FCD6D5' | '#DFFFDE';

export const NOTE_COLORS: NoteColor[] = ['#D9D0F8', '#F5EABC', '#FCD6D5', '#DFFFDE'];

export interface Note {
  id: string;
  title: string;
  content: string;
  color: NoteColor;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  createdAt: string; // ISO 8601
}

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export type CreateNotePayload = Omit<Note, 'id' | 'zIndex' | 'createdAt'>;
export type UpdateNotePayload = Partial<Omit<Note, 'id' | 'createdAt'>>;
