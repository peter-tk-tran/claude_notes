import { Layout } from './components/Layout';
import { Sidebar } from './components/sidebar/Sidebar';
import { EditorLayout } from './components/editor/EditorLayout';
import { CreateNoteModal } from './components/modals/CreateNoteModal';
import { CreateFolderModal } from './components/modals/CreateFolderModal';
import { DeleteConfirmModal } from './components/modals/DeleteConfirmModal';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';

function App() {
  useKeyboardShortcuts();

  return (
    <>
      <Layout sidebar={<Sidebar />} editor={<EditorLayout />} />
      <CreateNoteModal />
      <CreateFolderModal />
      <DeleteConfirmModal />
    </>
  );
}

export default App;
