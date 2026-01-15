import { useEffect } from 'react';
import { useNotesStore } from '../store/notesStore';
import { useUIStore } from '../store/uiStore';

export const useKeyboardShortcuts = () => {
  const { viewMode, setViewMode } = useNotesStore();
  const { openCreateNoteModal, openCreateFolderModal } = useUIStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
      const modKey = isMac ? e.metaKey : e.ctrlKey;

      // Cmd/Ctrl + N: Create new note
      if (modKey && e.key === 'n') {
        e.preventDefault();
        openCreateNoteModal();
        return;
      }

      // Cmd/Ctrl + Shift + N: Create new folder
      if (modKey && e.shiftKey && e.key === 'N') {
        e.preventDefault();
        openCreateFolderModal();
        return;
      }

      // Cmd/Ctrl + E: Toggle view mode
      if (modKey && e.key === 'e') {
        e.preventDefault();
        if (viewMode === 'edit') {
          setViewMode('split');
        } else if (viewMode === 'split') {
          setViewMode('preview');
        } else {
          setViewMode('edit');
        }
        return;
      }

      // Cmd/Ctrl + F: Focus search (handled by browser/search bar itself)
      // We'll let the browser handle this naturally
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [viewMode, setViewMode, openCreateNoteModal, openCreateFolderModal]);
};
