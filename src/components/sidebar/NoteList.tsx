import React from 'react';
import { Plus, FileText, Trash2, Pin } from 'lucide-react';
import { format } from 'date-fns';
import { useNotesStore } from '../../store/notesStore';
import { useUIStore } from '../../store/uiStore';
import { IconButton } from '../ui/IconButton';

export const NoteList: React.FC = () => {
  const { getFilteredNotes, activeNoteId, setActiveNote } = useNotesStore();
  const { openCreateNoteModal, openDeleteConfirmModal } = useUIStore();

  const notes = getFilteredNotes();

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-200">
        <h3 className="text-xs font-semibold text-gray-500 uppercase">
          Notes ({notes.length})
        </h3>
        <IconButton
          icon={<Plus className="w-3 h-3" />}
          label="New note"
          variant="ghost"
          onClick={openCreateNoteModal}
          className="p-1"
        />
      </div>

      <div className="flex-1 overflow-y-auto">
        {notes.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-4">
            <FileText className="w-12 h-12 text-gray-300 mb-2" />
            <p className="text-gray-500 text-sm">No notes found</p>
            <p className="text-gray-400 text-xs mt-1">Create a new note to get started</p>
          </div>
        ) : (
          <div className="space-y-1 p-2">
            {notes.map((note) => {
              const isActive = activeNoteId === note.id;
              const preview = note.content
                .replace(/^#+\s*/gm, '')
                .replace(/[*_~`]/g, '')
                .substring(0, 100);

              return (
                <div
                  key={note.id}
                  className={`p-3 rounded-lg cursor-pointer group transition-colors ${
                    isActive
                      ? 'bg-primary-100 border-l-4 border-primary-600'
                      : 'bg-white hover:bg-gray-100 border-l-4 border-transparent'
                  }`}
                  onClick={() => setActiveNote(note.id)}
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className="text-sm font-medium text-gray-900 flex items-center gap-1 flex-1">
                      {note.isPinned && <Pin className="w-3 h-3 text-primary-600" />}
                      {note.title}
                    </h4>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openDeleteConfirmModal('note', note.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-100 rounded"
                    >
                      <Trash2 className="w-3 h-3 text-red-600" />
                    </button>
                  </div>
                  {preview && (
                    <p className="text-xs text-gray-600 mb-2 line-clamp-2">{preview}</p>
                  )}
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>{format(note.updatedAt, 'MMM d, yyyy')}</span>
                    {note.tags.length > 0 && (
                      <div className="flex gap-1">
                        {note.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="px-1.5 py-0.5 bg-primary-100 text-primary-700 rounded text-xs"
                          >
                            #{tag}
                          </span>
                        ))}
                        {note.tags.length > 2 && (
                          <span className="text-gray-400">+{note.tags.length - 2}</span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
