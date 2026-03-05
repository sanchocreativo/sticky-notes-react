import type { NoteColor } from '../../../models/note';

export interface ColorPickerProps {
  currentColor: NoteColor;
  onSelect: (color: NoteColor) => void;
  onClose: () => void;
}
