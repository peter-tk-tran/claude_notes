# Notes App

A clean, Obsidian-like note-taking application built with React, TypeScript, and Tailwind CSS that runs entirely in your browser.

## Features

- 📝 **Markdown Editor** - Write notes in markdown with live preview
- 🔄 **Split View** - Toggle between edit, preview, and split modes
- 📁 **Folder Organization** - Organize notes in hierarchical folders
- 🏷️ **Auto-tagging** - Automatically extract hashtags from your notes
- 🔍 **Search** - Search across note titles, content, and tags
- 💾 **Auto-save** - Your notes are automatically saved as you type
- 🎨 **Clean UI** - Minimalist, distraction-free interface
- 💻 **Offline-first** - All data stored locally in your browser

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Zustand** - Lightweight state management
- **Tailwind CSS** - Utility-first styling
- **react-markdown** - Secure markdown rendering with GitHub flavored markdown
- **Vite** - Fast build tool and dev server

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Usage

### Keyboard Shortcuts

- `Cmd/Ctrl + N` - Create new note
- `Cmd/Ctrl + Shift + N` - Create new folder
- `Cmd/Ctrl + E` - Toggle view mode (edit → split → preview)

### Creating Notes

1. Click the "+" button in the sidebar or press `Cmd/Ctrl + N`
2. Enter a title and optionally select a folder
3. Start writing in markdown!

### Organizing with Folders

1. Click the "+" button next to "Folders" or press `Cmd/Ctrl + Shift + N`
2. Name your folder and optionally select a parent folder
3. Create nested folder structures as needed

### Using Tags

Simply add hashtags anywhere in your note content:
```markdown
# My Note

This is a note about #react and #typescript
```

Tags are automatically extracted and displayed in the note list.

### Search

Use the search bar at the top of the sidebar to filter notes by:
- Note title
- Note content
- Tags

## Data Storage

All notes and folders are stored in your browser's localStorage. Your data:
- ✅ Persists between sessions
- ✅ Works completely offline
- ✅ Stays private on your device
- ⚠️ Is tied to your browser (clearing browser data will delete notes)

## Future Enhancements

- Bidirectional linking with `[[wiki-style]]` syntax
- Graph view of note connections
- Export/import notes as markdown or JSON
- Dark mode theme
- Cloud sync and collaboration
- Advanced editor with syntax highlighting

## License

MIT
