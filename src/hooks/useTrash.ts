import { useRef, useCallback, useState } from 'react';
import { rectsOverlap } from '../utils/overlap';
import type { Rect } from '../models/note';

interface UseTrashReturn {
  trashRef: React.RefObject<HTMLDivElement>;
  isOverTrash: boolean;
  checkOverTrash: (noteRect: Rect) => boolean;
  resetTrash: () => void;
}

export function useTrash(): UseTrashReturn {
  const trashRef = useRef<HTMLDivElement>(null);
  const [isOverTrash, setIsOverTrash] = useState(false);

  const checkOverTrash = useCallback((noteRect: Rect): boolean => {
    if (!trashRef.current) return false;
    const dom = trashRef.current.getBoundingClientRect();
    const trashRect: Rect = { x: dom.left, y: dom.top, width: dom.width, height: dom.height };
    const overlaps = rectsOverlap(noteRect, trashRect);
    setIsOverTrash(overlaps);
    return overlaps;
  }, []);

  const resetTrash = useCallback(() => setIsOverTrash(false), []);

  return { trashRef, isOverTrash, checkOverTrash, resetTrash };
}
