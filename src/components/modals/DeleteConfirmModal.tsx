import React from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { useNotesStore } from '../../store/notesStore';
import { useUIStore } from '../../store/uiStore';
import { Button } from '../ui/Button';
import { IconButton } from '../ui/IconButton';

export const DeleteConfirmModal: React.FC = () => {
  const { deleteConfirmModal, closeDeleteConfirmModal } = useUIStore();
  const { deleteNote, deleteFolder, notes, folders } = useNotesStore();

  if (!deleteConfirmModal.isOpen) return null;

  const { itemType, itemId } = deleteConfirmModal;

  const handleDelete = () => {
    if (itemType === 'note' && itemId) {
      deleteNote(itemId);
    } else if (itemType === 'folder' && itemId) {
      deleteFolder(itemId);
    }
    closeDeleteConfirmModal();
  };

  const itemName =
    itemType === 'note' && itemId
      ? notes[itemId]?.title
      : itemType === 'folder' && itemId
      ? folders[itemId]?.name
      : '';

  const warningMessage =
    itemType === 'folder'
      ? 'Deleting this folder will move all notes and subfolders to the root level.'
      : 'This action cannot be undone.';

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-red-600" />
            <h2 className="text-xl font-semibold text-gray-900">Confirm Delete</h2>
          </div>
          <IconButton
            icon={<X className="w-5 h-5" />}
            label="Close"
            variant="ghost"
            onClick={closeDeleteConfirmModal}
          />
        </div>

        <div className="mb-6">
          <p className="text-gray-700 mb-2">
            Are you sure you want to delete <strong>{itemName}</strong>?
          </p>
          <p className="text-sm text-gray-500">{warningMessage}</p>
        </div>

        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={closeDeleteConfirmModal}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Delete {itemType === 'note' ? 'Note' : 'Folder'}
          </Button>
        </div>
      </div>
    </div>
  );
};
