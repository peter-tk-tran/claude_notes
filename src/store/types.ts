export interface Note {
  id: string;
  title: string;
  content: string;
  folderId: string | null;
  tags: string[];
  createdAt: number;
  updatedAt: number;
  isPinned?: boolean;
}

export interface Folder {
  id: string;
  name: string;
  parentId: string | null;
  createdAt: number;
  color?: string;
}

export interface NotesState {
  notes: Record<string, Note>;
  folders: Record<string, Folder>;
  activeNoteId: string | null;
  selectedFolderId: string | null;
  searchQuery: string;
  viewMode: 'edit' | 'preview' | 'split';

  // Actions
  createNote: (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => string;
  updateNote: (id: string, updates: Partial<Omit<Note, 'id' | 'createdAt'>>) => void;
  deleteNote: (id: string) => void;
  setActiveNote: (id: string | null) => void;

  createFolder: (name: string, parentId: string | null) => string;
  deleteFolder: (id: string) => void;

  setSelectedFolder: (id: string | null) => void;
  setSearchQuery: (query: string) => void;
  setViewMode: (mode: 'edit' | 'preview' | 'split') => void;

  // Selectors
  getFilteredNotes: () => Note[];
  getNotesInFolder: (folderId: string | null) => Note[];
  getFolderChildren: (parentId: string | null) => Folder[];
}

export interface UIState {
  isCreateNoteModalOpen: boolean;
  isCreateFolderModalOpen: boolean;
  deleteConfirmModal: {
    isOpen: boolean;
    itemType: 'note' | 'folder' | null;
    itemId: string | null;
  };
  sidebarWidth: number;
  editorSplitPosition: number;

  // Actions
  openCreateNoteModal: () => void;
  closeCreateNoteModal: () => void;
  openCreateFolderModal: () => void;
  closeCreateFolderModal: () => void;
  openDeleteConfirmModal: (itemType: 'note' | 'folder', itemId: string) => void;
  closeDeleteConfirmModal: () => void;
  setSidebarWidth: (width: number) => void;
  setEditorSplitPosition: (position: number) => void;
}
