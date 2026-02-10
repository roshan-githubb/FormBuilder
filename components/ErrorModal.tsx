'use client';

import { AlertCircle, X } from 'lucide-react';

interface ErrorModalProps {
  isOpen: boolean;
  onClose: () => void;
  missingFields: string[];
}

export default function ErrorModal({ isOpen, onClose, missingFields }: ErrorModalProps) {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 backdrop-blur-sm bg-white/30 flex items-center justify-center z-[100]"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-br from-red-500 to-red-600 p-8 flex justify-center">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
            <AlertCircle size={48} className="text-red-600" strokeWidth={3} />
          </div>
        </div>

        <div className="p-8">
          <div className="flex items-start justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800">
              Required Fields Missing
            </h2>
            <button
              onClick={onClose}
              className="p-1 text-gray-400 hover:text-gray-600 rounded"
            >
              <X size={24} />
            </button>
          </div>
          
          <p className="text-gray-600 mb-4">
            Please fill in the following required fields:
          </p>
          
          <div className="bg-red-50 rounded-lg p-4 mb-6 max-h-60 overflow-y-auto">
            <ul className="space-y-2">
              {missingFields.map((field, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-red-800">
                  <span className="text-red-600 mt-0.5">•</span>
                  <span>{field}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            onClick={onClose}
            className="w-full px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl font-medium hover:from-red-600 hover:to-red-700 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            OK, I'll fill them
          </button>
        </div>
      </div>
    </div>
  );
}
