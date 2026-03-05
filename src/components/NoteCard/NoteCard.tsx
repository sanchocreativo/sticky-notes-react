import { ColorPicker } from '../ColorPicker';
import { IconButton } from '../IconButton';
import { formatDate } from '../../utils/dateFormat';
import theme from '../../theme';
import { EditIcon, ResizeIcon } from '../Icons';
import { useNoteCard } from './hooks/useNoteCard';
import type { NoteCardProps } from './model';

export function NoteCard(props: NoteCardProps) {
  const { note, onDragStart, onResizeStart, isDragging, isOverTrash } = props;

  const {
    isEditing,
    showColorPicker,
    setShowColorPicker,
    localTitle,
    setLocalTitle,
    localContent,
    setLocalContent,
    titleRef,
    enterEditMode,
    saveEdits,
    handleKeyDown,
    handleColorSelect,
    handleMouseDown,
  } = useNoteCard(props);

  return (
    <div
      onMouseDown={handleMouseDown}
      className="absolute rounded-2xl shadow-md flex flex-col overflow-visible transition-shadow"
      style={{
        left: note.x,
        top: note.y,
        width: note.width,
        height: note.height,
        zIndex: note.zIndex,
        backgroundColor: note.color,
        opacity: isDragging && isOverTrash ? 0.5 : 1,
        outline: isDragging && isOverTrash ? `2px solid ${theme.palette.danger.main}` : 'none',
        cursor: isDragging ? 'grabbing' : 'default',
      }}
    >
      {/* Drag handle: colored header strip */}
      <div
        className="h-9 flex items-center justify-between px-3 flex-shrink-0 rounded-t-2xl select-none"
        style={{ backgroundColor: note.color, cursor: isDragging ? 'grabbing' : 'grab' }}
        onMouseDown={(e) => {
          if (isEditing) return;
          onDragStart(e, note.id, note.x, note.y);
        }}
      >
        <span className="text-xs font-medium opacity-60">{formatDate(note.createdAt)}</span>
        <div className="flex gap-1.5 items-center" onMouseDown={(e) => e.stopPropagation()}>
          <button
            onClick={(e) => { e.stopPropagation(); setShowColorPicker((v) => !v); }}
            className="w-5 h-5 rounded-full border-2 border-black/20 hover:border-black/40 transition-colors flex-shrink-0"
            style={{ backgroundColor: note.color }}
            aria-label="Change note color"
          />
          <IconButton onClick={enterEditMode} ariaLabel="Edit note">
            <EditIcon size={14} />
          </IconButton>
        </div>
      </div>

      {showColorPicker && (
        <ColorPicker
          currentColor={note.color}
          onSelect={handleColorSelect}
          onClose={() => setShowColorPicker(false)}
        />
      )}

      {/* Note body */}
      <div className="flex-1 px-3 pb-3 flex flex-col gap-1.5 overflow-hidden" onKeyDown={handleKeyDown}>
        {isEditing ? (
          <input
            ref={titleRef}
            value={localTitle}
            onChange={(e) => setLocalTitle(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); saveEdits(); } }}
            className="font-bold text-sm bg-transparent w-full outline-none border-b border-black/20 pb-0.5"
            placeholder="Title"
          />
        ) : (
          <p className="font-bold text-sm leading-snug line-clamp-2">{note.title}</p>
        )}

        {isEditing ? (
          <textarea
            value={localContent}
            onChange={(e) => setLocalContent(e.target.value)}
            className="flex-1 bg-transparent resize-none outline-none text-xs leading-relaxed"
            placeholder="Write something..."
          />
        ) : (
          <p
            className="text-xs leading-relaxed overflow-hidden flex-1"
            style={{ display: '-webkit-box', WebkitLineClamp: 6, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}
          >
            {note.content}
          </p>
        )}

        {isEditing && (
          <button
            onMouseDown={(e) => e.stopPropagation()}
            onClick={saveEdits}
            className="self-end text-xs font-semibold underline opacity-60 hover:opacity-100 transition-opacity mt-1"
          >
            Save
          </button>
        )}
      </div>

      {/* Resize handle: bottom-right corner */}
      <div
        className="absolute bottom-1 right-1 w-5 h-5 flex items-center justify-center opacity-30 hover:opacity-70 transition-opacity"
        style={{ cursor: 'se-resize' }}
        onMouseDown={(e) => onResizeStart(e, note.id, note.width, note.height)}
        aria-label="Resize note"
      >
        <ResizeIcon />
      </div>
    </div>
  );
}
