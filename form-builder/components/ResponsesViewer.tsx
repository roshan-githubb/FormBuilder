'use client';

import { useState, useEffect } from 'react';
import { X, Download, Trash2, FileJson, FileSpreadsheet } from 'lucide-react';
import { 
  loadResponsesFromStorage, 
  deleteResponseById, 
  clearResponsesFromStorage,
  exportResponsesToJson,
  exportResponsesToCsv,
  FormResponse 
} from '@/utils/storage';

interface ResponsesViewerProps {
  onClose: () => void;
}

export default function ResponsesViewer({ onClose }: ResponsesViewerProps) {
  const [responses, setResponses] = useState<FormResponse[]>([]);
  const [selectedResponse, setSelectedResponse] = useState<FormResponse | null>(null);

  useEffect(() => {
    loadResponses();
  }, []);

  const loadResponses = () => {
    const data = loadResponsesFromStorage();
    setResponses(data);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this response?')) {
      deleteResponseById(id);
      loadResponses();
      if (selectedResponse?.id === id) {
        setSelectedResponse(null);
      }
    }
  };

  const handleClearAll = () => {
    if (confirm('Are you sure you want to delete ALL responses? This cannot be undone.')) {
      clearResponsesFromStorage();
      loadResponses();
      setSelectedResponse(null);
    }
  };

  const handleExportJson = () => {
    const json = exportResponsesToJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `form-responses-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportCsv = () => {
    const csv = exportResponsesToCsv();
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `form-responses-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleString();
  };

  const renderResponseValue = (value: any) => {
    if (Array.isArray(value)) {
      return value.join(', ');
    }
    if (typeof value === 'object' && value !== null) {
      return JSON.stringify(value, null, 2);
    }
    return String(value);
  };

  return (
    <div className="fixed inset-0 backdrop-blur-sm bg-white/30 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] flex flex-col">
     
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-semibold text-gray-800">Form Responses</h2>
            <p className="text-sm text-gray-600 mt-1">
              {responses.length} {responses.length === 1 ? 'response' : 'responses'} saved in localStorage
            </p>
          </div>
          <div className="flex items-center gap-2">
            {responses.length > 0 && (
              <>
                <button
                  onClick={handleExportJson}
                  className="flex items-center gap-2 px-4 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
                  title="Export as JSON"
                >
                  <FileJson size={16} />
                  JSON
                </button>
                <button
                  onClick={handleExportCsv}
                  className="flex items-center gap-2 px-4 py-2 text-sm bg-green-600 text-white rounded hover:bg-green-700"
                  title="Export as CSV"
                >
                  <FileSpreadsheet size={16} />
                  CSV
                </button>
                <button
                  onClick={handleClearAll}
                  className="flex items-center gap-2 px-4 py-2 text-sm bg-red-600 text-white rounded hover:bg-red-700"
                  title="Clear all responses"
                >
                  <Trash2 size={16} />
                  Clear All
                </button>
              </>
            )}
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 rounded"
            >
              <X size={24} />
            </button>
          </div>
        </div>

     
        <div className="flex-1 overflow-hidden flex">
        
          <div className="w-1/3 border-r border-gray-200 overflow-y-auto">
            {responses.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                <p className="text-lg mb-2">No responses yet</p>
                <p className="text-sm">Responses will appear here when users submit the form</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-200">
                {responses.map((response) => (
                  <div
                    key={response.id}
                    onClick={() => setSelectedResponse(response)}
                    className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                      selectedResponse?.id === response.id ? 'bg-blue-50 border-l-4 border-blue-600' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-800 truncate">{response.formTitle}</p>
                        <p className="text-xs text-gray-500 mt-1">{formatDate(response.submittedAt)}</p>
                        <p className="text-xs text-gray-400 mt-1 truncate">ID: {response.id}</p>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(response.id);
                        }}
                        className="p-1 text-gray-400 hover:text-red-600 rounded"
                        title="Delete response"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {selectedResponse ? (
              <div>
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{selectedResponse.formTitle}</h3>
                  <p className="text-sm text-gray-600">Submitted: {formatDate(selectedResponse.submittedAt)}</p>
                  <p className="text-xs text-gray-400 mt-1">Response ID: {selectedResponse.id}</p>
                </div>

                <div className="space-y-4">
                  {Object.entries(selectedResponse.responses).map(([key, value]) => (
                    <div key={key} className="bg-gray-50 rounded-lg p-4">
                      <p className="text-sm font-medium text-gray-700 mb-2">{key}</p>
                      <div className="text-sm text-gray-900 whitespace-pre-wrap break-words">
                        {renderResponseValue(value)}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <button
                    onClick={() => {
                      const json = JSON.stringify(selectedResponse, null, 2);
                      const blob = new Blob([json], { type: 'application/json' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `response-${selectedResponse.id}.json`;
                      a.click();
                      URL.revokeObjectURL(url);
                    }}
                    className="flex items-center gap-2 px-4 py-2 text-sm bg-gray-600 text-white rounded hover:bg-gray-700"
                  >
                    <Download size={16} />
                    Download this response
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400">
                <p>Select a response to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
