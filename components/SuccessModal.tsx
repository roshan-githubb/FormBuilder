'use client';

import { Check } from 'lucide-react';

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  responseId: string;
}

export default function SuccessModal({ isOpen, onClose, responseId }: SuccessModalProps) {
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

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-8 flex justify-center">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
            <Check size={48} className="text-blue-600" strokeWidth={3} />
          </div>
        </div>


        <div className="p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            Form Submitted Successfully!
          </h2>
          <p className="text-gray-600 mb-6">
            Your response has been saved to localStorage.
          </p>
          
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <p className="text-xs text-gray-500 mb-1">Response ID</p>
            <p className="text-sm font-mono text-gray-800 break-all">
              {responseId}
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-medium hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
