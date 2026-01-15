import React, { useState } from 'react';
import { Folder, FolderOpen, ChevronRight, ChevronDown, Plus, Trash2 } from 'lucide-react';
import { useNotesStore } from '../../store/notesStore';
import { useUIStore } from '../../store/uiStore';
import { IconButton } from '../ui/IconButton';

export const FolderTree: React.FC = () => {
  const { folders, selectedFolderId, setSelectedFolder, getFolderChildren } = useNotesStore();
  const { openCreateFolderModal, openDeleteConfirmModal } = useUIStore();
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set());

  const toggleFolder = (folderId: string) => {
    setExpandedFolders((prev) => {
      const next = new Set(prev);
      if (next.has(folderId)) {
        next.delete(folderId);
      } else {
        next.add(folderId);
      }
      return next;
    });
  };

  const renderFolder = (folderId: string, depth: number = 0) => {
    const folder = folders[folderId];
    if (!folder) return null;

    const children = getFolderChildren(folderId);
    const isExpanded = expandedFolders.has(folderId);
    const isSelected = selectedFolderId === folderId;
    const hasChildren = children.length > 0;

    return (
      <div key={folderId}>
        <div
          className={`flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer group ${
            isSelected ? 'bg-primary-100 text-primary-900' : 'hover:bg-gray-200'
          }`}
          style={{ paddingLeft: `${depth * 16 + 8}px` }}
        >
          {hasChildren ? (
            <button
              onClick={() => toggleFolder(folderId)}
              className="p-0.5 hover:bg-gray-300 rounded"
            >
              {isExpanded ? (
                <ChevronDown className="w-3 h-3" />
              ) : (
                <ChevronRight className="w-3 h-3" />
              )}
            </button>
          ) : (
            <span className="w-4" />
          )}
          <div
            className="flex items-center gap-2 flex-1"
            onClick={() => setSelectedFolder(folderId)}
          >
            {isExpanded ? (
              <FolderOpen className="w-4 h-4" />
            ) : (
              <Folder className="w-4 h-4" />
            )}
            <span className="text-sm flex-1">{folder.name}</span>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              openDeleteConfirmModal('folder', folderId);
            }}
            className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-100 rounded"
          >
            <Trash2 className="w-3 h-3 text-red-600" />
          </button>
        </div>
        {isExpanded && children.map((child) => renderFolder(child.id, depth + 1))}
      </div>
    );
  };

  const rootFolders = getFolderChildren(null);

  return (
    <div className="px-2 py-2 border-b border-gray-200">
      <div className="flex items-center justify-between mb-2 px-2">
        <h3 className="text-xs font-semibold text-gray-500 uppercase">Folders</h3>
        <IconButton
          icon={<Plus className="w-3 h-3" />}
          label="New folder"
          variant="ghost"
          onClick={openCreateFolderModal}
          className="p-1"
        />
      </div>
      <div
        className={`flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer ${
          selectedFolderId === null ? 'bg-primary-100 text-primary-900' : 'hover:bg-gray-200'
        }`}
        onClick={() => setSelectedFolder(null)}
      >
        <Folder className="w-4 h-4" />
        <span className="text-sm">All Notes</span>
      </div>
      {rootFolders.map((folder) => renderFolder(folder.id))}
    </div>
  );
};
