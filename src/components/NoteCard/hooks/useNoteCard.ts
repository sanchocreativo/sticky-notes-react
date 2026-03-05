import { useState, useEffect, useRef } from 'react';
import type { NoteColor, UpdateNotePayload } from '../../../models/note';
import type { NoteCardProps } from '../model';

// Encapsulates all stateful logic for a single note card:
// edit mode, color picker visibility, and local draft state.
export function useNoteCard({ note, onUpdate, onBringToFront }: Pick<NoteCardProps, 'note' | 'onUpdate' | 'onBringToFront'>) {
  const [isEditing, setIsEditing] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [localTitle, setLocalTitle] = useState(note.title);
  const [localContent, setLocalContent] = useState(note.content);
  const titleRef = useRef<HTMLInputElement>(null);

  // Sync draft state when note is updated externally (e.g. optimistic rollback)
  useEffect(() => {
    if (!isEditing) {
      setLocalTitle(note.title);
      setLocalContent(note.content);
    }
  }, [note.title, note.content, isEditing]);

  function enterEditMode(e: React.MouseEvent) {
    e.stopPropagation();
    setIsEditing(true);
    setShowColorPicker(false);
    setTimeout(() => titleRef.current?.focus(), 0);
  }

  function saveEdits() {
    const payload: UpdateNotePayload = { title: localTitle, content: localContent };
    onUpdate(note.id, payload);
    setIsEditing(false);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Escape') {
      setLocalTitle(note.title);
      setLocalContent(note.content);
      setIsEditing(false);
    }
  }

  function handleColorSelect(color: NoteColor) {
    onUpdate(note.id, { color });
  }

  function handleMouseDown() {
    if (isEditing) return;
    onBringToFront(note.id);
  }

  return {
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
  };
}
