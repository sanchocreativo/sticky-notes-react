import { NOTE_COLORS } from '../../models/note';
import theme from '../../theme';
import type { ColorPickerProps } from './model';

export function ColorPicker({ currentColor, onSelect, onClose }: ColorPickerProps) {
  return (
    <div
      className="absolute top-8 right-2 z-10 bg-white rounded-xl shadow-lg p-2 flex gap-2"
      onMouseDown={(e) => e.stopPropagation()}
    >
      {NOTE_COLORS.map((color) => (
        <button
          key={color}
          onClick={() => { onSelect(color); onClose(); }}
          className="w-7 h-7 rounded-full border-2 transition-transform hover:scale-110"
          style={{
            backgroundColor: color,
            borderColor: currentColor === color ? theme.palette.text.primary : 'transparent',
            transform: currentColor === color ? 'scale(1.15)' : undefined,
          }}
          aria-label={`Set note color to ${color}`}
        />
      ))}
    </div>
  );
}
