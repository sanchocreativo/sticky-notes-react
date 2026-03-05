import type { Note, CreateNotePayload, UpdateNotePayload } from '../models/note';
import seedData from '../data/notes.json';
import { generateUUID } from '../utils/uuid';

const STORAGE_KEY = 'sticky_notes_v1';
const DELAY_MS = 300;

// Wraps a value in a Promise that resolves after DELAY_MS, simulating network I/O
function simulate<T>(value: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), DELAY_MS));
}

function readStorage(): Note[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as Note[];
  } catch {
    // Corrupted storage: fall through to seed data
  }
  return seedData as Note[];
}

function writeStorage(notes: Note[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

/** Fetch all notes. Simulates GET /notes */
export async function getNotes(): Promise<Note[]> {
  const notes = readStorage();
  return simulate([...notes]);
}

/** Create a new note. Simulates POST /notes */
export async function createNote(payload: CreateNotePayload): Promise<Note> {
  const notes = readStorage();
  const maxZ = notes.reduce((m, n) => Math.max(m, n.zIndex), 0);
  const newNote: Note = {
    ...payload,
    id: generateUUID(),
    zIndex: maxZ + 1,
    createdAt: new Date().toISOString(),
  };
  writeStorage([...notes, newNote]);
  return simulate({ ...newNote });
}

/** Update one or more fields of an existing note. Simulates PATCH /notes/:id */
export async function updateNote(id: string, payload: UpdateNotePayload): Promise<Note> {
  const notes = readStorage();
  const index = notes.findIndex((n) => n.id === id);
  if (index === -1) throw new Error(`Note ${id} not found`);
  const updated: Note = { ...notes[index], ...payload };
  notes[index] = updated;
  writeStorage(notes);
  return simulate({ ...updated });
}

/** Delete a note by id. Simulates DELETE /notes/:id */
export async function deleteNote(id: string): Promise<void> {
  const notes = readStorage();
  writeStorage(notes.filter((n) => n.id !== id));
  return simulate(undefined);
}

/** Bring a note to the front by assigning max(zIndex) + 1. Simulates PATCH /notes/:id */
export async function bringNoteToFront(id: string): Promise<Note> {
  const notes = readStorage();
  const maxZ = notes.reduce((m, n) => Math.max(m, n.zIndex), 0);
  return updateNote(id, { zIndex: maxZ + 1 });
}
