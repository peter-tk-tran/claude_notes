import React from 'react';
import { Panel, Group, Separator } from 'react-resizable-panels';
import { Eye, Edit, Columns } from 'lucide-react';
import { MarkdownEditor } from './MarkdownEditor';
import { MarkdownPreview } from './MarkdownPreview';
import { IconButton } from '../ui/IconButton';
import { useNotesStore } from '../../store/notesStore';

export const EditorLayout: React.FC = () => {
  const { activeNoteId, notes, viewMode, setViewMode, updateNote } = useNotesStore();

  const activeNote = activeNoteId ? notes[activeNoteId] : null;

  const handleContentChange = (content: string) => {
    if (activeNoteId) {
      // Extract title from first line or heading
      const lines = content.split('\n');
      const firstLine = lines[0] || 'Untitled';
      const title = firstLine.replace(/^#+\s*/, '').trim() || 'Untitled';

      // Extract tags (hashtags) from content
      const tagRegex = /#(\w+)/g;
      const tags = Array.from(content.matchAll(tagRegex), m => m[1]);
      const uniqueTags = [...new Set(tags)];

      updateNote(activeNoteId, { content, title, tags: uniqueTags });
    }
  };

  if (!activeNote) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-gray-500 text-lg mb-2">No note selected</p>
          <p className="text-gray-400 text-sm">Create a new note or select one from the sidebar</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col">
      {/* Toolbar */}
      <div className="h-12 border-b border-gray-200 flex items-center justify-between px-4 bg-white">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-medium text-gray-900">{activeNote.title}</h2>
        </div>
        <div className="flex items-center gap-1">
          <IconButton
            icon={<Edit className="w-4 h-4" />}
            label="Edit mode"
            variant={viewMode === 'edit' ? 'default' : 'ghost'}
            onClick={() => setViewMode('edit')}
          />
          <IconButton
            icon={<Columns className="w-4 h-4" />}
            label="Split mode"
            variant={viewMode === 'split' ? 'default' : 'ghost'}
            onClick={() => setViewMode('split')}
          />
          <IconButton
            icon={<Eye className="w-4 h-4" />}
            label="Preview mode"
            variant={viewMode === 'preview' ? 'default' : 'ghost'}
            onClick={() => setViewMode('preview')}
          />
        </div>
      </div>

      {/* Editor/Preview Area */}
      <div className="flex-1 overflow-hidden">
        {viewMode === 'edit' && (
          <MarkdownEditor
            value={activeNote.content}
            onChange={handleContentChange}
          />
        )}
        {viewMode === 'preview' && (
          <MarkdownPreview content={activeNote.content} />
        )}
        {viewMode === 'split' && (
          <Group orientation="horizontal">
            <Panel defaultSize={50} minSize={30}>
              <MarkdownEditor
                value={activeNote.content}
                onChange={handleContentChange}
              />
            </Panel>
            <Separator className="w-1 bg-gray-200 hover:bg-primary-400 transition-colors" />
            <Panel defaultSize={50} minSize={30}>
              <MarkdownPreview content={activeNote.content} />
            </Panel>
          </Group>
        )}
      </div>
    </div>
  );
};
