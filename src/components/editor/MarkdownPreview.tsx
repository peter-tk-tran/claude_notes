import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface MarkdownPreviewProps {
  content: string;
}

export const MarkdownPreview: React.FC<MarkdownPreviewProps> = ({ content }) => {
  if (!content) {
    return (
      <div className="w-full h-full flex items-center justify-center text-gray-400">
        <p>Nothing to preview yet...</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full overflow-y-auto p-6">
      <div className="markdown-preview max-w-4xl mx-auto">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
      </div>
    </div>
  );
};
