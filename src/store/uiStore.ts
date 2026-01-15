import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UIState } from './types';

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      isCreateNoteModalOpen: false,
      isCreateFolderModalOpen: false,
      deleteConfirmModal: {
        isOpen: false,
        itemType: null,
        itemId: null,
      },
      sidebarWidth: 300,
      editorSplitPosition: 50,

      openCreateNoteModal: () => set({ isCreateNoteModalOpen: true }),
      closeCreateNoteModal: () => set({ isCreateNoteModalOpen: false }),

      openCreateFolderModal: () => set({ isCreateFolderModalOpen: true }),
      closeCreateFolderModal: () => set({ isCreateFolderModalOpen: false }),

      openDeleteConfirmModal: (itemType, itemId) =>
        set({
          deleteConfirmModal: {
            isOpen: true,
            itemType,
            itemId,
          },
        }),

      closeDeleteConfirmModal: () =>
        set({
          deleteConfirmModal: {
            isOpen: false,
            itemType: null,
            itemId: null,
          },
        }),

      setSidebarWidth: (width) => set({ sidebarWidth: width }),
      setEditorSplitPosition: (position) => set({ editorSplitPosition: position }),
    }),
    {
      name: 'obsidian-ui-storage',
      version: 1,
    }
  )
);
