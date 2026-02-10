'use client';

import { useState, useReducer, useEffect } from 'react';
import React from 'react';
import { FormData, Group, Field } from '@/types/form';
import SectionCard from './SectionCard';
import FormHeader from './FormHeader';
import FloatingToolbar from './FloatingToolbar';
import FormPreview from './FormPreview';
import JsonPreview from './JsonPreview';
import ResponsesViewer from './ResponsesViewer';
import { Plus } from 'lucide-react';
import { saveFormToStorage, loadFormFromStorage } from '@/utils/storage';

type Action =
  | { type: 'UPDATE_FORM_INFO'; payload: { label?: string; description?: string } }
  | { type: 'ADD_GROUP' }
  | { type: 'UPDATE_GROUP'; payload: { groupIndex: number; updates: Partial<Group> } }
  | { type: 'DELETE_GROUP'; payload: { groupIndex: number } }
  | { type: 'ADD_QUESTION'; payload: { groupIndex: number } }
  | { type: 'UPDATE_QUESTION'; payload: { groupIndex: number; fieldIndex: number; updates: Partial<Field> } }
  | { type: 'DUPLICATE_QUESTION'; payload: { groupIndex: number; fieldIndex: number } }
  | { type: 'DELETE_QUESTION'; payload: { groupIndex: number; fieldIndex: number } }
  | { type: 'IMPORT_FORM'; payload: FormData };

function formReducer(state: FormData, action: Action): FormData {
  switch (action.type) {
    case 'UPDATE_FORM_INFO':
      return { ...state, ...action.payload };

    case 'ADD_GROUP': {
      const newGroup: Group = {
        key: `group-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        type: 'group',
        label: `Section ${state.formData.length + 1}`,
        description: '',
        isRepeatable: false,
        navigationAfter: 'next',
        fields: []
      };

      return { ...state, formData: [...state.formData, newGroup] };
    }

    case 'UPDATE_GROUP': {
      const updatedGroups = state.formData.map((group, index) =>
        index === action.payload.groupIndex
          ? { ...group, ...action.payload.updates }
          : group
      );
      return { ...state, formData: updatedGroups };
    }

    case 'DELETE_GROUP': {
      const updatedGroups = state.formData.filter((_, index) => index !== action.payload.groupIndex);
      return { ...state, formData: updatedGroups };
    }

    case 'ADD_QUESTION': {
      const newField: Field = {
        key: `field-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        type: 'radio',
        label: '',
        isRequired: false,
        options: [{ label: 'Option 1', value: 'option_1' }]
      };

      const updatedGroups = state.formData.map((group, index) =>
        index === action.payload.groupIndex
          ? { ...group, fields: [...group.fields, newField] }
          : group
      );

      return { ...state, formData: updatedGroups };
    }

    case 'UPDATE_QUESTION': {
      const updatedGroups = state.formData.map((group, gIndex) =>
        gIndex === action.payload.groupIndex
          ? {
              ...group,
              fields: group.fields.map((field, fIndex) =>
                fIndex === action.payload.fieldIndex
                  ? { ...field, ...action.payload.updates }
                  : field
              )
            }
          : group
      );
      return { ...state, formData: updatedGroups };
    }

    case 'DUPLICATE_QUESTION': {
      const group = state.formData[action.payload.groupIndex];
      const fieldToDuplicate = group.fields[action.payload.fieldIndex];
      const duplicatedField: Field = {
        ...fieldToDuplicate,
        key: `field-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        options: fieldToDuplicate.options ? [...fieldToDuplicate.options] : undefined
      };

      const updatedGroups = state.formData.map((g, gIndex) =>
        gIndex === action.payload.groupIndex
          ? {
              ...g,
              fields: [
                ...g.fields.slice(0, action.payload.fieldIndex + 1),
                duplicatedField,
                ...g.fields.slice(action.payload.fieldIndex + 1)
              ]
            }
          : g
      );

      return { ...state, formData: updatedGroups };
    }

    case 'DELETE_QUESTION': {
      const updatedGroups = state.formData.map((group, gIndex) =>
        gIndex === action.payload.groupIndex
          ? {
              ...group,
              fields: group.fields.filter((_, fIndex) => fIndex !== action.payload.fieldIndex)
            }
          : group
      );
      return { ...state, formData: updatedGroups };
    }

    case 'IMPORT_FORM':
      return action.payload;

    default:
      return state;
  }
}

const initialState: FormData = {
  label: 'Untitled form',
  description: '',
  formData: [
    {
      key: `group-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type: 'group',
      label: '',
      description: '',
      isRepeatable: false,
      navigationAfter: 'next',
      fields: []
    }
  ]
};

export default function FormBuilder() {
  const [formData, dispatch] = useReducer(formReducer, initialState);
  const [isHydrated, setIsHydrated] = useState(false);
  const [activeQuestionKey, setActiveQuestionKey] = useState<string>('');
  const [showPreview, setShowPreview] = useState(false);
  const [showJsonModal, setShowJsonModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [showResponsesModal, setShowResponsesModal] = useState(false);
  const [showMediaModal, setShowMediaModal] = useState(false);
  const [mediaType, setMediaType] = useState<'image' | 'video'>('image');
  const [mediaUrl, setMediaUrl] = useState('');
  const [uploadedMedia, setUploadedMedia] = useState<string | null>(null);

  // Load from localStorage after hydration 
  useEffect(() => {
    const savedForm = loadFormFromStorage();
    if (savedForm) {
      dispatch({ type: 'IMPORT_FORM', payload: savedForm });
    }
    setIsHydrated(true);
  }, []);

  // Auto-save to localStorage whenever formData changes 
  useEffect(() => {
    if (isHydrated) {
      saveFormToStorage(formData);
    }
  }, [formData, isHydrated]);

  const handleAddGroup = () => {
    dispatch({ type: 'ADD_GROUP' });
  };

  const handleUpdateGroup = (groupIndex: number, updates: Partial<Group>) => {
    dispatch({ type: 'UPDATE_GROUP', payload: { groupIndex, updates } });
  };

  const handleDeleteGroup = (groupIndex: number) => {
    dispatch({ type: 'DELETE_GROUP', payload: { groupIndex } });
    setActiveQuestionKey('');
  };

  const handleAddQuestion = (groupIndex: number) => {
    dispatch({ type: 'ADD_QUESTION', payload: { groupIndex } });
  };

  const handleUpdateQuestion = (groupIndex: number, fieldIndex: number, updates: Partial<Field>) => {
    dispatch({ type: 'UPDATE_QUESTION', payload: { groupIndex, fieldIndex, updates } });
  };

  const handleDuplicateQuestion = (groupIndex: number, fieldIndex: number) => {
    dispatch({ type: 'DUPLICATE_QUESTION', payload: { groupIndex, fieldIndex } });
  };

  const handleDeleteQuestion = (groupIndex: number, fieldIndex: number) => {
    dispatch({ type: 'DELETE_QUESTION', payload: { groupIndex, fieldIndex } });
    setActiveQuestionKey('');
  };

  const handleImport = (data: FormData) => {
    dispatch({ type: 'IMPORT_FORM', payload: data });
    setActiveQuestionKey('');
  };

  const handleMediaUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Revoke previous Blob URL if it exists
      if (uploadedMedia && uploadedMedia.startsWith('blob:')) {
        URL.revokeObjectURL(uploadedMedia);
      }
      const blobUrl = URL.createObjectURL(file);
      setUploadedMedia(blobUrl);
    }
  };

  const handleAddMedia = () => {
    if ((mediaUrl || uploadedMedia) && formData.formData.length > 0) {
      const lastGroupIndex = formData.formData.length - 1;
      const newField: Field = {
        key: `field-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        type: mediaType,
        label: '',
        mediaUrl: mediaUrl || uploadedMedia || '',
        isRequired: false
      };
      dispatch({ 
        type: 'UPDATE_GROUP', 
        payload: { 
          groupIndex: lastGroupIndex, 
          updates: { 
            fields: [...formData.formData[lastGroupIndex].fields, newField] 
          } 
        } 
      });
      setShowMediaModal(false);
      setMediaUrl('');
  
      setUploadedMedia(null);
    }
  };

  // Cleanup Blob URLs on unmount
  React.useEffect(() => {
    return () => {
      if (uploadedMedia && uploadedMedia.startsWith('blob:')) {
        URL.revokeObjectURL(uploadedMedia);
      }
    };
  }, [uploadedMedia]);

  return (
    <div className="min-h-screen bg-[#f0ebf8]">

      <div className="bg-white border-b border-gray-200">
        <div className="max-w-[770px] mx-auto px-3 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zM6 20V4h7v5h5v11H6z"/>
              </svg>
            </div>
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <span className="text-sm text-gray-500 whitespace-nowrap">Saransa Form Builder</span>
              <span className="text-gray-300">|</span>
              <input
                type="text"
                value={formData.label}
                onChange={(e) => dispatch({ type: 'UPDATE_FORM_INFO', payload: { label: e.target.value } })}
                className="text-base font-normal text-gray-800 bg-transparent border-none focus:outline-none flex-1 min-w-0 truncate"
                placeholder="Untitled form"
                title={formData.label}
              />
            </div>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0 ml-4">
            <button 
              onClick={() => setShowPreview(true)}
              className="px-4 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded font-medium"
            >
              Preview
            </button>
            <button 
              onClick={() => setShowResponsesModal(true)}
              className="px-4 py-2 text-sm text-green-600 hover:bg-green-50 rounded font-medium"
            >
              Responses
            </button>
            <button 
              onClick={() => setShowJsonModal(true)}
              className="px-6 py-2 text-sm bg-blue-600 text-white hover:bg-blue-700 rounded font-medium"
            >
              Send
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[770px] mx-auto py-3 px-3">
        <div className="space-y-3">
        
          <FormHeader
            title={formData.label}
            description={formData.description || ''}
            onUpdateTitle={(label) => dispatch({ type: 'UPDATE_FORM_INFO', payload: { label } })}
            onUpdateDescription={(description) => dispatch({ type: 'UPDATE_FORM_INFO', payload: { description } })}
          />

      
          {formData.formData.map((group, groupIndex) => (
            <SectionCard
              key={group.key}
              group={group}
              groupIndex={groupIndex}
              totalSections={formData.formData.length}
              allGroups={formData.formData}
              activeQuestionKey={activeQuestionKey}
              onUpdateGroup={(updates) => handleUpdateGroup(groupIndex, updates)}
              onDeleteGroup={() => handleDeleteGroup(groupIndex)}
              onAddQuestion={() => handleAddQuestion(groupIndex)}
              onUpdateQuestion={(fieldIndex, updates) => handleUpdateQuestion(groupIndex, fieldIndex, updates)}
              onDuplicateQuestion={(fieldIndex) => handleDuplicateQuestion(groupIndex, fieldIndex)}
              onDeleteQuestion={(fieldIndex) => handleDeleteQuestion(groupIndex, fieldIndex)}
              onActivateQuestion={setActiveQuestionKey}
            />
          ))}

  
          <button
            onClick={handleAddGroup}
            className="w-full py-4 bg-white border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-all flex items-center justify-center gap-2 font-medium"
          >
            <Plus size={20} />
            Add section
          </button>
        </div>
      </div>

  
      <FloatingToolbar 
        onAddQuestion={() => formData.formData.length > 0 && handleAddQuestion(formData.formData.length - 1)} 
        onAddSection={handleAddGroup}
        onImport={() => setShowImportModal(true)}
        onAddImage={() => {
          setMediaType('image');
          setShowMediaModal(true);
        }}
        onAddVideo={() => {
          setMediaType('video');
          setShowMediaModal(true);
        }}
        onAddTitle={() => {
          // Add a title/description card to the last section
          if (formData.formData.length > 0) {
            const lastGroupIndex = formData.formData.length - 1;
            const newField: Field = {
              key: `field-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
              type: 'title',
              label: 'Untitled Title',
              description: 'Description (optional)',
              isRequired: false
            };
            dispatch({ 
              type: 'UPDATE_GROUP', 
              payload: { 
                groupIndex: lastGroupIndex, 
                updates: { 
                  fields: [...formData.formData[lastGroupIndex].fields, newField] 
                } 
              } 
            });
          }
        }}
      />

  
      {showPreview && (
        <FormPreview formData={formData} onClose={() => setShowPreview(false)} />
      )}


      {showResponsesModal && (
        <ResponsesViewer onClose={() => setShowResponsesModal(false)} />
      )}

      {showJsonModal && (
        <div className="fixed inset-0 backdrop-blur-sm bg-white/30 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[80vh] flex flex-col">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-800">Export Form</h2>
              <p className="text-sm text-gray-600 mt-1">Copy or download your form configuration</p>
            </div>
            <div className="flex-1 overflow-auto p-6">
              <JsonPreview formData={formData} />
            </div>
            <div className="p-4 border-t border-gray-200 flex justify-end">
              <button
                onClick={() => setShowJsonModal(false)}
                className="px-6 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}


      {showImportModal && (
        <div className="fixed inset-0 backdrop-blur-sm bg-white/30 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[80vh] flex flex-col">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-800">Import Form</h2>
              <p className="text-sm text-gray-600 mt-1">Paste your form JSON to import</p>
            </div>
            <div className="flex-1 overflow-auto p-6">
              <textarea
                id="import-json-textarea"
                className="w-full h-64 p-3 border border-gray-300 rounded font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder='Paste your JSON here...'
              />
            </div>
            <div className="p-4 border-t border-gray-200 flex justify-end gap-2">
              <button
                onClick={() => setShowImportModal(false)}
                className="px-6 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  try {
                    const textarea = document.getElementById('import-json-textarea') as HTMLTextAreaElement;
                    const json = JSON.parse(textarea.value);
                    handleImport(json);
                    setShowImportModal(false);
                    textarea.value = '';
                  } catch (e) {
                    alert('Invalid JSON format. Please check your input.');
                  }
                }}
                className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
              >
                Import
              </button>
            </div>
          </div>
        </div>
      )}

      {showMediaModal && (
        <div className="fixed inset-0 backdrop-blur-sm bg-white/30 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800">
                Add {mediaType === 'image' ? 'Image' : 'Video'}
              </h3>
              <button
                onClick={() => {
                  setShowMediaModal(false);
                  setMediaUrl('');
                  setUploadedMedia(null);
                }}
                className="p-1 text-gray-400 hover:text-gray-600 rounded"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>

            <div className="p-6 space-y-4">

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {mediaType === 'video' ? 'Video URL' : 'Image URL'}
                </label>
                <input
                  type="text"
                  value={mediaUrl}
                  onChange={(e) => setMediaUrl(e.target.value)}
                  placeholder={mediaType === 'video' ? 'https://youtube.com/...' : 'https://example.com/image.jpg'}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-gray-300"></div>
                <span className="text-sm text-gray-500">OR</span>
                <div className="flex-1 h-px bg-gray-300"></div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload {mediaType === 'video' ? 'Video' : 'Image'}
                </label>
                <input
                  id="media-upload"
                  type="file"
                  accept={mediaType === 'video' ? 'video/*' : 'image/*'}
                  onChange={handleMediaUpload}
                  className="hidden"
                />
                <button
                  onClick={() => document.getElementById('media-upload')?.click()}
                  className="w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded hover:border-blue-600 hover:bg-blue-50 transition-colors text-sm text-gray-600"
                >
                  Click to upload or drag and drop
                </button>
                {uploadedMedia && (
                  <div className="mt-3">
                    {mediaType === 'video' ? (
                      <video src={uploadedMedia} controls className="w-full h-32 rounded" />
                    ) : (
                      <img src={uploadedMedia} alt="Preview" className="w-full h-32 object-cover rounded" />
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 p-4 border-t border-gray-200">
              <button
                onClick={() => {
                  setShowMediaModal(false);
                  setMediaUrl('');
                  setUploadedMedia(null);
                }}
                className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleAddMedia}
                disabled={!mediaUrl && !uploadedMedia}
                className="px-4 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Add {mediaType === 'video' ? 'Video' : 'Image'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
