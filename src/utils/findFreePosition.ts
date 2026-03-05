import type { Note, Rect } from '../models/note';
import { rectsOverlap } from './overlap';

const NOTE_WIDTH = 220;
const NOTE_HEIGHT = 240;
const GAP = 16; // minimum space between notes

// Scans the board in a grid pattern and returns the first position where a
// new note of default size does not overlap any existing note.
// Falls back to (40, 100) offset from the last note if the board is very crowded.
export function findFreePosition(notes: Note[]): { x: number; y: number } {
  const STEP = 20;
  const BOARD_W = 2800;
  const BOARD_H = 1800;
  const TOP_OFFSET = 80; // clear the header

  const candidate: Rect = { x: 0, y: TOP_OFFSET, width: NOTE_WIDTH, height: NOTE_HEIGHT };

  for (let y = TOP_OFFSET; y + NOTE_HEIGHT < BOARD_H; y += STEP) {
    for (let x = 40; x + NOTE_WIDTH < BOARD_W; x += STEP) {
      candidate.x = x;
      candidate.y = y;

      const paddedCandidate: Rect = {
        x: x - GAP,
        y: y - GAP,
        width: NOTE_WIDTH + GAP * 2,
        height: NOTE_HEIGHT + GAP * 2,
      };

      const overlaps = notes.some((n) =>
        rectsOverlap(paddedCandidate, { x: n.x, y: n.y, width: n.width, height: n.height })
      );

      if (!overlaps) return { x, y };
    }
  }

  // Board is fully packed — stack with a small offset from the last note
  const last = notes[notes.length - 1];
  return last ? { x: last.x + 24, y: last.y + 24 } : { x: 40, y: TOP_OFFSET };
}
