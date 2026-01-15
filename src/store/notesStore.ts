import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuid } from 'uuid';
import type { Note, Folder, NotesState } from './types';

export const useNotesStore = create<NotesState>()(
  persist(
    (set, get) => ({
      notes: {},
      folders: {},
      activeNoteId: null,
      selectedFolderId: null,
      searchQuery: '',
      viewMode: 'split',

      createNote: (noteData) => {
        const id = uuid();
        const note: Note = {
          ...noteData,
          id,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        };
        set((state) => ({
          notes: { ...state.notes, [id]: note },
          activeNoteId: id,
        }));
        return id;
      },

      updateNote: (id, updates) => {
        set((state) => ({
          notes: {
            ...state.notes,
            [id]: { ...state.notes[id], ...updates, updatedAt: Date.now() },
          },
        }));
      },

      deleteNote: (id) => {
        set((state) => {
          const { [id]: _, ...remainingNotes } = state.notes;
          return {
            notes: remainingNotes,
            activeNoteId: state.activeNoteId === id ? null : state.activeNoteId,
          };
        });
      },

      setActiveNote: (id) => set({ activeNoteId: id }),

      createFolder: (name, parentId) => {
        const id = uuid();
        const folder: Folder = {
          id,
          name,
          parentId,
          createdAt: Date.now(),
        };
        set((state) => ({
          folders: { ...state.folders, [id]: folder },
        }));
        return id;
      },

      deleteFolder: (id) => {
        set((state) => {
          const { [id]: _, ...remainingFolders } = state.folders;
          // Move notes in deleted folder to root
          const updatedNotes = Object.fromEntries(
            Object.entries(state.notes).map(([noteId, note]) => [
              noteId,
              note.folderId === id ? { ...note, folderId: null } : note,
            ])
          );
          // Also move child folders to root
          const updatedFolders = Object.fromEntries(
            Object.entries(remainingFolders).map(([folderId, folder]) => [
              folderId,
              folder.parentId === id ? { ...folder, parentId: null } : folder,
            ])
          );
          return {
            folders: updatedFolders,
            notes: updatedNotes,
            selectedFolderId: state.selectedFolderId === id ? null : state.selectedFolderId,
          };
        });
      },

      setSelectedFolder: (id) => set({ selectedFolderId: id }),
      setSearchQuery: (query) => set({ searchQuery: query }),
      setViewMode: (mode) => set({ viewMode: mode }),

      getFilteredNotes: () => {
        const { notes, searchQuery, selectedFolderId } = get();
        let filtered = Object.values(notes);

        // Filter by folder
        if (selectedFolderId !== null) {
          filtered = filtered.filter((note) => note.folderId === selectedFolderId);
        }

        // Filter by search
        if (searchQuery) {
          const query = searchQuery.toLowerCase();
          filtered = filtered.filter(
            (note) =>
              note.title.toLowerCase().includes(query) ||
              note.content.toLowerCase().includes(query) ||
              note.tags.some((tag) => tag.toLowerCase().includes(query))
          );
        }

        // Sort by update time (newest first), with pinned notes on top
        return filtered.sort((a, b) => {
          if (a.isPinned && !b.isPinned) return -1;
          if (!a.isPinned && b.isPinned) return 1;
          return b.updatedAt - a.updatedAt;
        });
      },

      getNotesInFolder: (folderId) => {
        return Object.values(get().notes)
          .filter((note) => note.folderId === folderId)
          .sort((a, b) => {
            if (a.isPinned && !b.isPinned) return -1;
            if (!a.isPinned && b.isPinned) return 1;
            return b.updatedAt - a.updatedAt;
          });
      },

      getFolderChildren: (parentId) => {
        return Object.values(get().folders)
          .filter((folder) => folder.parentId === parentId)
          .sort((a, b) => a.name.localeCompare(b.name));
      },
    }),
    {
      name: 'obsidian-notes-storage',
      version: 1,
    }
  )
);
