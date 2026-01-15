import React from 'react';
import { FileText } from 'lucide-react';

interface LayoutProps {
  sidebar: React.ReactNode;
  editor: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ sidebar, editor }) => {
  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-white">
      {/* Header */}
      <header className="h-14 border-b border-gray-200 flex items-center px-4 bg-white">
        <div className="flex items-center gap-2">
          <FileText className="w-6 h-6 text-primary-600" />
          <h1 className="text-xl font-semibold text-gray-900">Notes</h1>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <div className="w-80 border-r border-gray-200 bg-gray-50 overflow-hidden flex flex-col">
          {sidebar}
        </div>

        {/* Editor Area */}
        <div className="flex-1 overflow-hidden">
          {editor}
        </div>
      </div>
    </div>
  );
};
