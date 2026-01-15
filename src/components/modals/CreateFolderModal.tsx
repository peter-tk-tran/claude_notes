import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useNotesStore } from '../../store/notesStore';
import { useUIStore } from '../../store/uiStore';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { IconButton } from '../ui/IconButton';

export const CreateFolderModal: React.FC = () => {
  const { isCreateFolderModalOpen, closeCreateFolderModal } = useUIStore();
  const { createFolder, folders } = useNotesStore();
  const [name, setName] = useState('');
  const [parentId, setParentId] = useState<string | null>(null);

  if (!isCreateFolderModalOpen) return null;

  const handleCreate = () => {
    if (name.trim()) {
      createFolder(name.trim(), parentId);
      setName('');
      setParentId(null);
      closeCreateFolderModal();
    }
  };

  const handleClose = () => {
    setName('');
    setParentId(null);
    closeCreateFolderModal();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Create New Folder</h2>
          <IconButton
            icon={<X className="w-5 h-5" />}
            label="Close"
            variant="ghost"
            onClick={handleClose}
          />
        </div>

        <div className="space-y-4">
          <Input
            label="Folder Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter folder name"
            autoFocus
            onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Parent Folder
            </label>
            <select
              value={parentId || ''}
              onChange={(e) => setParentId(e.target.value || null)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">Root (No parent)</option>
              {Object.values(folders).map((folder) => (
                <option key={folder.id} value={folder.id}>
                  {folder.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex justify-end gap-2 mt-6">
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleCreate} disabled={!name.trim()}>
            Create Folder
          </Button>
        </div>
      </div>
    </div>
  );
};
