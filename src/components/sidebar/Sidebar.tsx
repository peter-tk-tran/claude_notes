import React from 'react';
import { SearchBar } from './SearchBar';
import { FolderTree } from './FolderTree';
import { NoteList } from './NoteList';

export const Sidebar: React.FC = () => {
  return (
    <>
      <SearchBar />
      <FolderTree />
      <NoteList />
    </>
  );
};
