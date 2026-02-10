'use client';

import { useState } from 'react';
import { FormData, Field, FileUploadValue } from '@/types/form';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import React from 'react';
import { saveResponseToStorage, FormResponse } from '@/utils/storage';
import SuccessModal from './SuccessModal';
import ErrorModal from './ErrorModal';


const RenderFormattedText = ({ text, className }: { text: string; className?: string }) => {
  return <span className={className} dangerouslySetInnerHTML={{ __html: text }} />;
};


const getYouTubeEmbedUrl = (url: string): string => {
  if (!url) return url;

  if (url.includes('youtube.com/embed/')) {
    return url;
  }
  
 
  const watchMatch = url.match(/[?&]v=([^&]+)/);
  if (watchMatch) {
    return `https://www.youtube.com/embed/${watchMatch[1]}`;
  }
  

  const shortMatch = url.match(/youtu\.be\/([^?]+)/);
  if (shortMatch) {
    return `https://www.youtube.com/embed/${shortMatch[1]}`;
  }
  

  return url;
};

interface FormPreviewProps {
  formData: FormData;
  onClose: () => void;
}

export default function FormPreview({ formData, onClose }: FormPreviewProps) {
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [responses, setResponses] = useState<Record<string, any>>({});
  const [sectionInstances, setSectionInstances] = useState<Record<string, number>>({});
  const [currentInstanceIndex, setCurrentInstanceIndex] = useState<Record<string, number>>({});
  const [formKey, setFormKey] = useState(0); 
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [submittedResponseId, setSubmittedResponseId] = useState('');
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [missingFields, setMissingFields] = useState<string[]>([]);
  const totalSections = formData.formData.length;
  const currentSection = formData.formData[currentSectionIndex];
  
 
  React.useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);
  
 
  const instanceIndex = currentInstanceIndex[currentSection.key] || 0;
  const totalInstances = sectionInstances[currentSection.key] || 1;

  const getAcceptedFileTypes = (allowedTypes?: string[]) => {
    if (!allowedTypes || allowedTypes.length === 0) return undefined;
    
    const typeMap: Record<string, string> = {
      'document': '.doc,.docx,.txt,.rtf',
      'spreadsheet': '.xls,.xlsx,.csv',
      'pdf': '.pdf',
      'presentation': '.ppt,.pptx',
      'drawing': '.svg,.ai',
      'image': 'image/*',
      'video': 'video/*',
      'audio': 'audio/*'
    };
    
    return allowedTypes.map(type => typeMap[type] || '').filter(Boolean).join(',');
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: Field) => {
    const files = Array.from(e.target.files || []);
    const maxFiles = field.fileConfig?.maxFiles || 1;
    const maxFileSize = (field.fileConfig?.maxFileSize || 10) * 1024 * 1024; 
    
 
    if (files.length > maxFiles) {
      alert(`You can only upload up to ${maxFiles} file(s)`);
      return;
    }
    

    const oversizedFiles = files.filter(file => file.size > maxFileSize);
    if (oversizedFiles.length > 0) {
      alert(`Some files exceed the maximum size of ${field.fileConfig?.maxFileSize || 10} MB`);
      return;
    }
    
    // Validate file types if specific types are allowed
    if (field.fileConfig?.allowSpecificTypes && field.fileConfig.allowedTypes) {
      const allowedExtensions = getAcceptedFileTypes(field.fileConfig.allowedTypes)?.split(',') || [];
      const invalidFiles = files.filter(file => {
        const extension = '.' + file.name.split('.').pop()?.toLowerCase();
        return !allowedExtensions.some(ext => ext.includes(extension) || file.type.startsWith(ext.replace('/*', '')));
      });
      
      if (invalidFiles.length > 0) {
        alert('Some files have invalid types');
        return;
      }
    }
    
    // Convert files to FileUploadValue format
    const fileValues: FileUploadValue[] = await Promise.all(
      files.map(async (file) => {
    
        const fileUrl = URL.createObjectURL(file);
        
        return {
          fileName: file.name,
          fileUrl: fileUrl,
          fileSize: file.size,
          mimeType: file.type
        };
      })
    );
    
    setResponses(prev => ({
      ...prev,
      [field.key]: fileValues
    }));
    
    console.log('Files uploaded:', fileValues);
  };

  const handleNext = () => {
    const navigationAfter = currentSection.navigationAfter || 'next';
    
    if (navigationAfter === 'submit') {
      handleSubmit();
      return;
    }
    
    if (navigationAfter === 'next') {
      if (currentSectionIndex < totalSections - 1) {
        setCurrentSectionIndex(currentSectionIndex + 1);
      } else {
        handleSubmit();
      }
    } else {
      
      const targetIndex = formData.formData.findIndex(g => g.key === navigationAfter);
      if (targetIndex !== -1) {
        setCurrentSectionIndex(targetIndex);
      }
    }
  };

  const handleSubmit = () => {
    const missingFields: string[] = [];
    
    formData.formData.forEach((group, groupIndex) => {
      group.fields.forEach(field => {
        if (field.type === 'title' || field.type === 'image' || field.type === 'video') {
          return;
        }
        
        if (field.isRequired) {
          if (group.isRepeatable) {
            const instances = sectionInstances[group.key] || 1;
            for (let i = 0; i < instances; i++) {
              const fieldKey = `${field.key}-instance-${i}`;
              const value = responses[fieldKey];
              
              if (value === undefined || value === null || value === '' || 
                  (Array.isArray(value) && value.length === 0)) {
                missingFields.push(`${group.label || `Section ${groupIndex + 1}`}: ${field.label}`);
              }
            }
          } else {
            const fieldKey = `${field.key}-instance-0`;
            const value = responses[fieldKey];
            
            if (value === undefined || value === null || value === '' || 
                (Array.isArray(value) && value.length === 0)) {
              missingFields.push(`${group.label || `Section ${groupIndex + 1}`}: ${field.label}`);
            }
          }
        }
      });
    });
    
    if (missingFields.length > 0) {
      setMissingFields(missingFields);
      setShowErrorModal(true);
      return;
    }
    
    const groupedResponse = {
      label: formData.label,
      formData: formData.formData.map(group => {
        const fieldValues: Record<string, any> = {};
        
        group.fields.forEach(field => {
          if (group.isRepeatable) {
            const instances = sectionInstances[group.key] || 1;
            const instanceValues: any[] = [];
            
            for (let i = 0; i < instances; i++) {
              const fieldKey = `${field.key}-instance-${i}`;
              if (responses[fieldKey] !== undefined) {
                instanceValues.push(responses[fieldKey]);
              }
            }
            
            fieldValues[field.key] = {
              key: field.key,
              type: field.type,
              label: field.label,
              value: instanceValues.length > 0 ? instanceValues : null,
              isRequired: field.isRequired
            };
          } else {
            const fieldKey = `${field.key}-instance-0`;
            fieldValues[field.key] = {
              key: field.key,
              type: field.type,
              label: field.label,
              value: responses[fieldKey] !== undefined ? responses[fieldKey] : null,
              isRequired: field.isRequired
            };
          }
        });

        return {
          key: group.key,
          type: group.type,
          label: group.label,
          value: fieldValues,
          isRepeatable: group.isRepeatable
        };
      })
    };

    // Save response to localStorage
    const response: FormResponse = {
      id: `response-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      formTitle: formData.label,
      submittedAt: new Date().toISOString(),
      responses: groupedResponse
    };
    
    const saved = saveResponseToStorage(response);
    
    console.log('Form responses (grouped):', groupedResponse);
    console.log('Form responses (flat):', responses);
    
    if (saved) {
      setSubmittedResponseId(response.id);
      setShowSuccessModal(true);
    } else {
      alert('Form submitted! However, there was an error saving to localStorage.\n\nCheck console for response data.');
    }
    
    setResponses({});
    setCurrentSectionIndex(0);
    setSectionInstances({});
    setCurrentInstanceIndex({});
    setFormKey(prev => prev + 1); 
  };

  const handleAddInstance = () => {
    const newCount = totalInstances + 1;
    setSectionInstances(prev => ({
      ...prev,
      [currentSection.key]: newCount
    }));
    setCurrentInstanceIndex(prev => ({
      ...prev,
      [currentSection.key]: newCount - 1
    }));
  };

  const handleRemoveInstance = (indexToRemove: number) => {
    if (totalInstances <= 1) return;
    
    const newCount = totalInstances - 1;
    setSectionInstances(prev => ({
      ...prev,
      [currentSection.key]: newCount
    }));
    
    if (instanceIndex >= newCount) {
      setCurrentInstanceIndex(prev => ({
        ...prev,
        [currentSection.key]: newCount - 1
      }));
    }
  };

  const handleInstanceChange = (newIndex: number) => {
    setCurrentInstanceIndex(prev => ({
      ...prev,
      [currentSection.key]: newIndex
    }));
  };

  const handleBack = () => {
    if (currentSectionIndex > 0) {
      setCurrentSectionIndex(currentSectionIndex - 1);
    }
  };

  const isFirstSection = currentSectionIndex === 0;
  const isLastSection = currentSectionIndex === totalSections - 1;
  const navigationAfter = currentSection.navigationAfter || 'next';
  const showSubmit = navigationAfter === 'submit' || (navigationAfter === 'next' && isLastSection);

  return (
    <>
    <div className="fixed inset-0 bg-gray-100 z-50 overflow-auto" key={formKey}>
      <div className="min-h-screen py-8">
        <div className="max-w-[770px] mx-auto px-3 relative">
         
          <button
            onClick={onClose}
            className="absolute -top-2 -right-2 p-2.5 bg-blue-500 text-white rounded-full shadow-2xl hover:shadow-red-500/50 hover:scale-110 transition-all duration-200 z-50 cursor-pointer"
          >
            <X size={20} />
          </button>

          
            <div className="bg-white rounded-2xl border-2 border-blue-200 p-8 mb-4 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-blue-600 animate-gradient"></div>
              <h1 className="text-4xl font-bold text-blue-600 mb-3">
                <RenderFormattedText text={formData.label} />
              </h1>
              {formData.description && (
                <p className="text-base text-gray-600 leading-relaxed">
                  <RenderFormattedText text={formData.description} />
                </p>
              )}
            </div>

            {Array.from({ length: totalInstances }).map((_, idx) => (
              <React.Fragment key={`${currentSection.key}-instance-${idx}`}>
             
                {currentSection.isRepeatable && totalInstances > 1 && (
                  <div className="bg-white rounded-lg border border-gray-200 p-4 mb-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-medium text-gray-700">
                        {currentSection.label} #{idx + 1}
                      </h3>
                      {idx === instanceIndex && idx > 0 && (
                        <button
                          onClick={() => handleRemoveInstance(idx)}
                          className="text-sm text-red-600 hover:text-red-700"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {(!currentSection.isRepeatable || idx === 0) && (currentSection.label || currentSection.description) && (
                  <div className="bg-gradient-to-br from-white to-blue-50 rounded-2xl border-l-4 border-blue-500 p-6 mb-3">
                    {currentSection.label && (
                      <h2 className="text-2xl font-bold text-blue-600 mb-2">
                        <RenderFormattedText text={currentSection.label} />
                      </h2>
                    )}
                    {currentSection.description && (
                      <p className="text-base text-gray-600 leading-relaxed">
                        <RenderFormattedText text={currentSection.description} />
                      </p>
                    )}
                  </div>
                )}

                {currentSection.fields.map((field) => {
                  const fieldKey = `${field.key}-instance-${idx}`;
                  
                  if (field.type === 'title') {
                    return (
                      <div key={fieldKey} className="bg-gradient-to-br from-white to-blue-50 rounded-2xl border border-blue-200 shadow-lg p-6 mb-3">
                        <h3 className="text-2xl font-bold text-gray-800 mb-2">
                          <RenderFormattedText text={field.label} />
                        </h3>
                        {field.description && (
                          <p className="text-sm text-gray-600">
                            <RenderFormattedText text={field.description} />
                          </p>
                        )}
                      </div>
                    );
                  }
                  
                  if (field.type === 'image') {
                    return (
                      <div key={fieldKey} className="bg-white rounded-2xl border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 mb-3">
                        {field.label && (
                          <h3 className="text-base font-medium text-gray-700 mb-3">
                            <RenderFormattedText text={field.label} />
                          </h3>
                        )}
                        {field.mediaUrl && (
                          <img 
                            src={field.mediaUrl} 
                            alt="Form image" 
                            className="w-full max-h-96 object-contain rounded-xl"
                          />
                        )}
                      </div>
                    );
                  }
                  
                  if (field.type === 'video') {
                    return (
                      <div key={fieldKey} className="bg-white rounded-2xl border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 mb-3">
                        {field.label && (
                          <h3 className="text-base font-medium text-gray-700 mb-3">
                            <RenderFormattedText text={field.label} />
                          </h3>
                        )}
                        {field.mediaUrl && (
                          <div className="aspect-video bg-gray-100 rounded-xl overflow-hidden">
                            <iframe
                              src={getYouTubeEmbedUrl(field.mediaUrl)}
                              className="w-full h-full"
                              allowFullScreen
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            />
                          </div>
                        )}
                      </div>
                    );
                  }
                  
                  return (
                    <div 
                      key={fieldKey}
                      className={`bg-white rounded-2xl border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 p-6 mb-3 ${
                        idx !== instanceIndex ? 'opacity-50' : ''
                      }`}
                    >
                      <div>
                        <label className="block text-base font-medium text-gray-900 mb-4">
                          <RenderFormattedText text={field.label} />
                          {field.isRequired && <span className="text-red-500 ml-1">*</span>}
                        </label>

                        {field.inlineImage && (
                          <div className="mb-4">
                            <img 
                              src={field.inlineImage} 
                              alt="Question image" 
                              className="w-full max-h-64 object-contain rounded"
                            />
                          </div>
                        )}

                    {field.type === 'text' && (
                      <input
                        type="text"
                        value={responses[fieldKey] || ''}
                        onChange={(e) => setResponses(prev => ({ ...prev, [fieldKey]: e.target.value }))}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:outline-none transition-all duration-200"
                        placeholder="Your answer"
                      />
                    )}

                    {field.type === 'textarea' && (
                      <textarea
                        value={responses[fieldKey] || ''}
                        onChange={(e) => setResponses(prev => ({ ...prev, [fieldKey]: e.target.value }))}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:outline-none transition-all duration-200 resize-none"
                        rows={4}
                        placeholder="Your answer"
                      />
                    )}

                    {field.type === 'number' && (
                      <input
                        type="number"
                        value={responses[fieldKey] || ''}
                        onChange={(e) => setResponses(prev => ({ ...prev, [fieldKey]: e.target.value }))}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:outline-none transition-all duration-200"
                        placeholder="Your answer"
                      />
                    )}

                    {field.type === 'radio' && field.options && (
                      <div className="space-y-2">
                        {field.options.map((option) => (
                          <label key={option.value} className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-50 cursor-pointer transition-all duration-200 group">
                            <input
                              type="radio"
                              name={fieldKey}
                              value={option.value}
                              checked={responses[fieldKey] === option.value}
                              onChange={(e) => setResponses(prev => ({ ...prev, [fieldKey]: e.target.value }))}
                              className="w-5 h-5 text-blue-600 focus:ring-2 focus:ring-blue-500 cursor-pointer"
                            />
                            <span className="text-base text-gray-700 group-hover:text-blue-700 transition-colors">{option.label}</span>
                          </label>
                        ))}
                        {field.hasOtherOption && (
                          <label className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-50 cursor-pointer transition-all duration-200 group">
                            <input
                              type="radio"
                              name={fieldKey}
                              value="other"
                              checked={responses[fieldKey]?.startsWith?.('other:')}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setResponses(prev => ({ ...prev, [fieldKey]: 'other:' }));
                                }
                              }}
                              className="w-5 h-5 text-blue-600 focus:ring-2 focus:ring-blue-500 cursor-pointer"
                            />
                            <span className="text-base text-gray-700 mr-2 group-hover:text-blue-700 transition-colors">Other:</span>
                            <input
                              type="text"
                              value={responses[fieldKey]?.startsWith?.('other:') ? responses[fieldKey].substring(6) : ''}
                              onChange={(e) => setResponses(prev => ({ ...prev, [fieldKey]: 'other:' + e.target.value }))}
                              placeholder="Your answer"
                              className="flex-1 px-3 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none transition-all duration-200"
                            />
                          </label>
                        )}
                      </div>
                    )}

                    {field.type === 'checkbox' && field.options && (
                      <div className="space-y-2">
                        {field.options.map((option) => (
                          <label key={option.value} className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-50 cursor-pointer transition-all duration-200 group">
                            <input
                              type="checkbox"
                              value={option.value}
                              checked={Array.isArray(responses[fieldKey]) && responses[fieldKey].includes(option.value)}
                              onChange={(e) => {
                                const currentValues = Array.isArray(responses[fieldKey]) ? responses[fieldKey] : [];
                                if (e.target.checked) {
                                  setResponses(prev => ({ ...prev, [fieldKey]: [...currentValues, option.value] }));
                                } else {
                                  setResponses(prev => ({ ...prev, [fieldKey]: currentValues.filter(v => v !== option.value) }));
                                }
                              }}
                              className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
                            />
                            <span className="text-base text-gray-700 group-hover:text-blue-700 transition-colors">{option.label}</span>
                          </label>
                        ))}
                        {field.hasOtherOption && (
                          <label className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-50 cursor-pointer transition-all duration-200 group">
                            <input
                              type="checkbox"
                              value="other"
                              checked={Array.isArray(responses[fieldKey]) && responses[fieldKey].some(v => typeof v === 'string' && v.startsWith('other:'))}
                              onChange={(e) => {
                                const currentValues = Array.isArray(responses[fieldKey]) ? responses[fieldKey] : [];
                                if (e.target.checked) {
                                  setResponses(prev => ({ ...prev, [fieldKey]: [...currentValues, 'other:'] }));
                                } else {
                                  setResponses(prev => ({ ...prev, [fieldKey]: currentValues.filter(v => !v.startsWith('other:')) }));
                                }
                              }}
                              className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
                            />
                            <span className="text-base text-gray-700 mr-2 group-hover:text-blue-700 transition-colors">Other:</span>
                            <input
                              type="text"
                              value={(() => {
                                if (!Array.isArray(responses[fieldKey])) return '';
                                const otherValue = responses[fieldKey].find(v => typeof v === 'string' && v.startsWith('other:'));
                                return otherValue ? otherValue.substring(6) : '';
                              })()}
                              onChange={(e) => {
                                const currentValues = Array.isArray(responses[fieldKey]) ? responses[fieldKey] : [];
                                const withoutOther = currentValues.filter(v => !v.startsWith('other:'));
                                setResponses(prev => ({ ...prev, [fieldKey]: [...withoutOther, 'other:' + e.target.value] }));
                              }}
                              placeholder="Your answer"
                              className="flex-1 px-3 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none transition-all duration-200"
                            />
                          </label>
                        )}
                      </div>
                    )}

                    {field.type === 'select' && field.options && (
                      <select 
                        value={responses[fieldKey] || ''}
                        onChange={(e) => setResponses(prev => ({ ...prev, [fieldKey]: e.target.value }))}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:outline-none transition-all duration-200 bg-white text-gray-700 cursor-pointer"
                      >
                        <option value="">Choose</option>
                        {field.options.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    )}

                    {field.type === 'date' && (
                      <input
                        type="date"
                        value={responses[fieldKey] || ''}
                        onChange={(e) => setResponses(prev => ({ ...prev, [fieldKey]: e.target.value }))}
                        className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:outline-none transition-all duration-200 cursor-pointer"
                      />
                    )}

                    {field.type === 'time' && (
                      <input
                        type="time"
                        value={responses[fieldKey] || ''}
                        onChange={(e) => setResponses(prev => ({ ...prev, [fieldKey]: e.target.value }))}
                        className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:outline-none transition-all duration-200 cursor-pointer"
                      />
                    )}

                    {field.type === 'file' && (
                      <div className="space-y-3">
                        <div className="relative">
                          <input
                            id={`file-${fieldKey}`}
                            type="file"
                            multiple={field.fileConfig && field.fileConfig.maxFiles > 1}
                            accept={field.fileConfig?.allowSpecificTypes ? getAcceptedFileTypes(field.fileConfig.allowedTypes) : undefined}
                            onChange={(e) => handleFileUpload(e, field)}
                            className="hidden"
                          />
                          <label
                            htmlFor={`file-${fieldKey}`}
                            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl text-sm hover:shadow-lg hover:scale-105 cursor-pointer transition-all duration-200 font-medium"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                            </svg>
                            Add file
                          </label>
                        </div>
                        {field.fileConfig && (
                          <div className="flex items-start gap-2 text-xs text-gray-600 bg-blue-50 p-3 rounded-xl border border-blue-100">
                            <svg className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                            </svg>
                            <div className="flex-1">
                              {field.fileConfig.allowSpecificTypes && field.fileConfig.allowedTypes && field.fileConfig.allowedTypes.length > 0 && (
                                <p className="mb-1">
                                  <span className="font-medium">Allowed types:</span> {field.fileConfig.allowedTypes.join(', ')}
                                </p>
                              )}
                              <p>
                                <span className="font-medium">Maximum:</span> {field.fileConfig.maxFiles} file(s), up to {field.fileConfig.maxFileSize} MB each
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {field.type === 'scale' && (
                      <div className="flex items-center gap-6 py-2">
                        {[1, 2, 3, 4, 5].map((num) => (
                          <label key={num} className="flex flex-col items-center gap-2 cursor-pointer group">
                            <input
                              type="radio"
                              name={fieldKey}
                              value={num}
                              checked={responses[fieldKey] === num.toString()}
                              onChange={(e) => setResponses(prev => ({ ...prev, [fieldKey]: e.target.value }))}
                              className="w-5 h-5 text-blue-600 focus:ring-2 focus:ring-blue-500 cursor-pointer"
                            />
                            <span className="text-sm text-gray-600 font-medium group-hover:text-blue-600 group-hover:scale-110 transition-all duration-200">{num}</span>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>
                    </div>
                  );
                })}
              </React.Fragment>
            ))}

            
            {currentSection.isRepeatable && (
              <div className="bg-blue-50 rounded-2xl border border-blue-200 p-4 mb-3 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-700 font-medium">
                      Viewing instance {instanceIndex + 1} of {totalInstances}
                    </span>
                  </div>
                  <button
                    onClick={handleAddInstance}
                    className="px-4 py-2 text-sm bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200 font-medium cursor-pointer"
                  >
                    + Add more
                  </button>
                </div>
              </div>
            )}

            
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleBack}
                    disabled={isFirstSection}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                      isFirstSection
                        ? 'text-gray-400 cursor-not-allowed bg-gray-100'
                        : 'text-blue-600 hover:bg-blue-50 border-2 border-blue-500 hover:scale-105 cursor-pointer'
                    }`}
                  >
                    <ChevronLeft size={18} />
                    Back
                  </button>

                  <button
                    onClick={handleNext}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-105 hover:shadow-lg cursor-pointer bg-gradient-to-r from-blue-500 to-blue-600 text-white"
                  >
                    {showSubmit ? 'Submit' : 'Next'}
                    {!showSubmit && <ChevronRight size={18} />}
                  </button>
                </div>

                <button
                  onClick={() => {
                    setResponses({});
                    setSectionInstances({});
                    setCurrentInstanceIndex({});
                    setCurrentSectionIndex(0);
                    setFormKey(prev => prev + 1); 
                  }}
                  className="text-blue-600 hover:text-blue-700 font-medium text-sm hover:underline transition-all duration-200 cursor-pointer"
                >
                  Clear form
                </button>
              </div>
            </div>
          </div>
        </div>
    </div>

      <SuccessModal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        responseId={submittedResponseId}
      />

      <ErrorModal
        isOpen={showErrorModal}
        onClose={() => setShowErrorModal(false)}
        missingFields={missingFields}
      />
    </>
  );
}
