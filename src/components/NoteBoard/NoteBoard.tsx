import { NoteCard } from '../NoteCard';
import { TrashZone } from '../TrashZone';
import { useNoteBoard } from './hooks/useNoteBoard';
import type { NoteBoardProps } from './model';

export function NoteBoard(props: NoteBoardProps) {
  const { onUpdate, onBringToFront } = props;

  const {
    boardRef,
    trashRef,
    draggingNoteId,
    isOverTrash,
    resizingNote,
    sortedNotes,
    startDrag,
    startResize,
    handleBoardMouseDown,
  } = useNoteBoard(props);

  return (
    <div
      ref={boardRef}
      className="absolute inset-0 overflow-auto"
      style={{ cursor: draggingNoteId ? 'grabbing' : 'default' }}
      onMouseDown={handleBoardMouseDown}
    >
      {/* Canvas larger than the viewport so notes can be freely placed */}
      <div className="relative" style={{ minWidth: '100vw', minHeight: '100vh', width: 3000, height: 2000 }}>
        {sortedNotes.map((note) => (
          <NoteCard
            key={note.id}
            note={resizingNote?.id === note.id ? { ...note, width: resizingNote.width, height: resizingNote.height } : note}
            onUpdate={onUpdate}
            onBringToFront={onBringToFront}
            onDragStart={startDrag}
            onResizeStart={startResize}
            isDragging={draggingNoteId === note.id}
            isOverTrash={draggingNoteId === note.id && isOverTrash}
          />
        ))}
      </div>

      {draggingNoteId !== null && (
        <TrashZone trashRef={trashRef} isActive={isOverTrash} />
      )}
    </div>
  );
}
