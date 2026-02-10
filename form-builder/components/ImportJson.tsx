'use client';

import { FormData } from '@/types/form';
import { Upload, X } from 'lucide-react';
import { useState } from 'react';

interface ImportJsonProps {
  onImport: (data: FormData) => void;
}

export default function ImportJson({ onImport }: ImportJsonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [jsonText, setJsonText] = useState('');
  const [error, setError] = useState('');

  const handleImport = () => {
    try {
      const parsed = JSON.parse(jsonText);
      
      if (!parsed.label || !Array.isArray(parsed.formData)) {
        setError('Invalid JSON structure. Must have "label" and "formData" array.');
        return;
      }

      onImport(parsed);
      setJsonText('');
      setError('');
      setIsOpen(false);
    } catch (e) {
      setError('Invalid JSON format. Please check your syntax.');
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded text-gray-700 hover:bg-gray-50 transition-colors text-sm"
      >
        <Upload size={18} />
        Import
      </button>
    );
  }

  return (
    <div className="fixed inset-0 backdrop-blur-sm bg-white/30 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[80vh] flex flex-col">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-800">Import JSON</h3>
          <button
            onClick={() => {
              setIsOpen(false);
              setJsonText('');
              setError('');
            }}
            className="p-1 text-gray-400 hover:text-gray-600"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 p-4 overflow-auto">
          <textarea
            value={jsonText}
            onChange={(e) => {
              setJsonText(e.target.value);
              setError('');
            }}
            className="w-full h-64 p-3 border border-gray-300 rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder='Paste your JSON here...'
          />
          {error && (
            <p className="mt-2 text-sm text-red-600">{error}</p>
          )}
        </div>

        <div className="p-4 border-t border-gray-200 flex justify-end gap-2">
          <button
            onClick={() => {
              setIsOpen(false);
              setJsonText('');
              setError('');
            }}
            className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleImport}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Import
          </button>
        </div>
      </div>
    </div>
  );
}
