'use client';

import { FormData } from '@/types/form';
import { Download, Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface JsonPreviewProps {
  formData: FormData;
}

export default function JsonPreview({ formData }: JsonPreviewProps) {
  const [copied, setCopied] = useState(false);

  const jsonString = JSON.stringify(formData, null, 2);

  const handleDownload = () => {
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${formData.label.toLowerCase().replace(/\s+/g, '-') || 'form'}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(jsonString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-3">
      <h3 className="font-semibold text-gray-800">Form JSON</h3>
      <div className="flex gap-2">
        <button
          onClick={handleCopy}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded transition-colors text-sm"
        >
          {copied ? (
            <>
              <Check size={16} className="text-green-600" />
              <span className="font-medium">Copied!</span>
            </>
          ) : (
            <>
              <Copy size={16} />
              <span className="font-medium">Copy</span>
            </>
          )}
        </button>
        <button
          onClick={handleDownload}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors text-sm"
        >
          <Download size={16} />
          <span className="font-medium">Download</span>
        </button>
      </div>
      <div className="bg-gray-50 rounded border border-gray-200 p-4 max-h-96 overflow-auto">
        <pre className="text-xs font-mono text-gray-700 whitespace-pre-wrap">
          {jsonString}
        </pre>
      </div>
    </div>
  );
}
