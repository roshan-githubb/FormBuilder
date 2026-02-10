'use client';

import { Plus, Type, Image as ImageIcon, Video, Grid3x3 } from 'lucide-react';

interface FloatingToolbarProps {
  onAddQuestion: () => void;
  onAddSection: () => void;
  onImport: () => void;
  onAddImage: () => void;
  onAddVideo: () => void;
  onAddTitle: () => void;
}

export default function FloatingToolbar({ 
  onAddQuestion, 
  onAddSection, 
  onImport, 
  onAddImage, 
  onAddVideo, 
  onAddTitle 
}: FloatingToolbarProps) {
  return (
    <div className="fixed top-1/2 -translate-y-1/2 bg-white rounded-lg shadow-lg border border-gray-300 p-1 flex flex-col gap-0 z-40" style={{ left: 'calc(50% + 385px + 24px)' }}>
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onAddQuestion();
        }}
        className="p-3 text-gray-700 hover:bg-gray-100 rounded transition-colors cursor-pointer"
        title="Add question"
      >
        <Plus size={24} />
      </button>
      <div className="h-px bg-gray-200 mx-2"></div>
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onImport();
        }}
        className="p-3 text-gray-700 hover:bg-gray-100 rounded transition-colors cursor-pointer"
        title="Import questions"
      >
        <Type size={24} />
      </button>
      <div className="h-px bg-gray-200 mx-2"></div>
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onAddTitle();
        }}
        className="p-3 text-gray-700 hover:bg-gray-100 rounded transition-colors cursor-pointer"
        title="Add title and description"
      >
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"/>
        </svg>
      </button>
      <div className="h-px bg-gray-200 mx-2"></div>
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onAddImage();
        }}
        className="p-3 text-gray-700 hover:bg-gray-100 rounded transition-colors cursor-pointer"
        title="Add image"
      >
        <ImageIcon size={24} />
      </button>
      <div className="h-px bg-gray-200 mx-2"></div>
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onAddVideo();
        }}
        className="p-3 text-gray-700 hover:bg-gray-100 rounded transition-colors cursor-pointer"
        title="Add video"
      >
        <Video size={24} />
      </button>
      <div className="h-px bg-gray-200 mx-2"></div>
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onAddSection();
        }}
        className="p-3 text-gray-700 hover:bg-gray-100 rounded transition-colors cursor-pointer"
        title="Add section"
      >
        <Grid3x3 size={24} />
      </button>
    </div>
  );
}
