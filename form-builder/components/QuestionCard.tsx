'use client';

import { Field, FieldType, FieldOption } from '@/types/form';
import { GripVertical, Image as ImageIcon, Copy, Trash2, MoreVertical, Bold, Italic, Underline, Link as LinkIcon, X } from 'lucide-react';
import { useState, useRef } from 'react';
import React from 'react';
import LinkModal from './LinkModal';

interface QuestionCardProps {
  question: Field;
  index: number;
  isActive: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
  onUpdate: (updates: Partial<Field>) => void;
  onDuplicate: () => void;
  onDelete: () => void;
}

export default function QuestionCard({
  question,
  index,
  isActive,
  onActivate,
  onDeactivate,
  onUpdate,
  onDuplicate,
  onDelete
}: QuestionCardProps) {
  const [showMenu, setShowMenu] = useState(false);
  const [showFormattingLabel, setShowFormattingLabel] = useState(false);
  const [showFormattingTitle, setShowFormattingTitle] = useState(false);
  const [showFormattingDescription, setShowFormattingDescription] = useState(false);
  const [showFormattingMediaTitle, setShowFormattingMediaTitle] = useState(false);
  const [activeFormats, setActiveFormats] = useState<Set<string>>(new Set());
  const [showImageModal, setShowImageModal] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [showLinkModal, setShowLinkModal] = useState(false);
  const [selectedText, setSelectedText] = useState('');
  const [currentField, setCurrentField] = useState<'label' | 'description' | 'mediaTitle'>('label');
  const labelInputRef = useRef<HTMLDivElement>(null);
  const titleInputRef = useRef<HTMLDivElement>(null);
  const descriptionInputRef = useRef<HTMLDivElement>(null);
  const mediaTitleInputRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const showOptions = question.type === 'radio' || question.type === 'checkbox' || question.type === 'select';
  const isTitleType = question.type === 'title';
  const isMediaType = question.type === 'image' || question.type === 'video';

  React.useEffect(() => {
    if (!isInitialized && labelInputRef.current && question.label && !isTitleType && !isMediaType) {
      labelInputRef.current.innerHTML = question.label;
    }
    if (!isInitialized && titleInputRef.current && question.label && isTitleType) {
      titleInputRef.current.innerHTML = question.label;
    }
    if (!isInitialized && descriptionInputRef.current && question.description) {
      descriptionInputRef.current.innerHTML = question.description;
    }
    if (!isInitialized && mediaTitleInputRef.current && question.label && isMediaType) {
      mediaTitleInputRef.current.innerHTML = question.label;
    }
    if (!isInitialized) {
      setIsInitialized(true);
    }
  }, [isInitialized, question.label, question.description, isTitleType, isMediaType]);

  const fieldTypes: { value: FieldType; label: string; icon: string }[] = [
    { value: 'text', label: 'Short answer', icon: '-' },
    { value: 'textarea', label: 'Paragraph', icon: '≡' },
    { value: 'number', label: 'Number', icon: '#' },
    { value: 'radio', label: 'Multiple choice', icon: '◉' },
    { value: 'checkbox', label: 'Checkboxes', icon: '☑' },
    { value: 'select', label: 'Dropdown', icon: '▼' },
    { value: 'file', label: 'File upload', icon: '📎' },
    { value: 'scale', label: 'Linear scale', icon: '━' },
    { value: 'date', label: 'Date', icon: '📅' },
    { value: 'time', label: 'Time', icon: '🕐' },
  ];

  const handleAddOption = () => {
    const newOption: FieldOption = {
      label: `Option ${(question.options?.length || 0) + 1}`,
      value: `option_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    };
    onUpdate({
      options: [...(question.options || []), newOption]
    });
  };

  const handleAddOther = () => {
    onUpdate({ hasOtherOption: true });
  };

  const handleRemoveOther = () => {
    onUpdate({ hasOtherOption: false });
  };

  const handleUpdateOption = (index: number, label: string) => {
    const updatedOptions = [...(question.options || [])];
    updatedOptions[index] = {
      label,
      value: label.toLowerCase().replace(/\s+/g, '_')
    };
    onUpdate({ options: updatedOptions });
  };

  const handleRemoveOption = (index: number) => {
    const updatedOptions = question.options?.filter((_, i) => i !== index);
    onUpdate({ options: updatedOptions });
  };

  const handleTypeChange = (newType: FieldType) => {
    const updates: Partial<Field> = { type: newType };

    if ((newType === 'radio' || newType === 'checkbox' || newType === 'select') && !question.options) {
      updates.options = [{ label: 'Option 1', value: 'option_1' }];
    }

    if (newType === 'file' && !question.fileConfig) {
      updates.fileConfig = {
        allowSpecificTypes: false,
        allowedTypes: [],
        maxFiles: 1,
        maxFileSize: 10
      };
    }

    onUpdate(updates);
  };

  const checkActiveFormats = () => {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) {
      setActiveFormats(new Set());
      return;
    }

    const formats = new Set<string>();
    let node = selection.anchorNode;
    
    while (node && node !== labelInputRef.current && node !== titleInputRef.current && 
           node !== descriptionInputRef.current && node !== mediaTitleInputRef.current) {
      if (node.nodeType === Node.ELEMENT_NODE) {
        const element = node as HTMLElement;
        const tagName = element.tagName.toLowerCase();
        
        if (tagName === 'b' || tagName === 'strong') formats.add('bold');
        if (tagName === 'i' || tagName === 'em') formats.add('italic');
        if (tagName === 'u') formats.add('underline');
        if (tagName === 'a') formats.add('link');
      }
      node = node.parentNode;
    }
    
    setActiveFormats(formats);
  };

  const applyFormatting = (format: string, field: 'label' | 'description' | 'mediaTitle') => {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return;
    
    const range = selection.getRangeAt(0);
    const isActive = activeFormats.has(format);
    
    if (isActive) {
      let node = selection.anchorNode;
      while (node && node !== labelInputRef.current && node !== titleInputRef.current && 
             node !== descriptionInputRef.current && node !== mediaTitleInputRef.current) {
        if (node.nodeType === Node.ELEMENT_NODE) {
          const element = node as HTMLElement;
          const tagName = element.tagName.toLowerCase();
          
          let shouldUnwrap = false;
          if (format === 'bold' && (tagName === 'b' || tagName === 'strong')) shouldUnwrap = true;
          if (format === 'italic' && (tagName === 'i' || tagName === 'em')) shouldUnwrap = true;
          if (format === 'underline' && tagName === 'u') shouldUnwrap = true;
          if (format === 'link' && tagName === 'a') shouldUnwrap = true;
          
          if (shouldUnwrap) {
            const parent = element.parentNode;
            if (parent) {
              while (element.firstChild) {
                parent.insertBefore(element.firstChild, element);
              }
              parent.removeChild(element);
            }
            break;
          }
        }
        node = node.parentNode;
      }
    } else {
      if (range.collapsed && format !== 'link') return;
      
      if (format === 'link') {
        // Get selected text for link modal
        const text = range.toString();
        setSelectedText(text);
        // Determine which field is active
        if (document.activeElement === labelInputRef.current || document.activeElement === titleInputRef.current) {
          setCurrentField('label');
        } else if (document.activeElement === descriptionInputRef.current) {
          setCurrentField('description');
        } else if (document.activeElement === mediaTitleInputRef.current) {
          setCurrentField('mediaTitle');
        }
        setShowLinkModal(true);
        return;
      }
      
      let element: HTMLElement;
      
      switch (format) {
        case 'bold':
          element = document.createElement('b');
          break;
        case 'italic':
          element = document.createElement('i');
          break;
        case 'underline':
          element = document.createElement('u');
          break;
        default:
          return;
      }

      try {
        range.surroundContents(element);
        selection.removeAllRanges();
      } catch (e) {
        document.execCommand(format, false);
      }
    }
    
    if (labelInputRef.current && document.activeElement === labelInputRef.current) {
      onUpdate({ label: labelInputRef.current.innerHTML });
    }
    if (titleInputRef.current && document.activeElement === titleInputRef.current) {
      onUpdate({ label: titleInputRef.current.innerHTML });
    }
    if (descriptionInputRef.current && document.activeElement === descriptionInputRef.current) {
      onUpdate({ description: descriptionInputRef.current.innerHTML });
    }
    if (mediaTitleInputRef.current && document.activeElement === mediaTitleInputRef.current) {
      onUpdate({ label: mediaTitleInputRef.current.innerHTML });
    }
    
    checkActiveFormats();
  };

  const handleInsertLink = (text: string, url: string) => {
    const element = document.createElement('a');
    element.setAttribute('href', url);
    element.setAttribute('target', '_blank');
    element.setAttribute('rel', 'noopener noreferrer');
    element.style.color = '#1a73e8';
    element.style.textDecoration = 'underline';
    element.textContent = text;

    let ref: HTMLDivElement | null = null;
    if (currentField === 'label') {
      ref = isTitleType ? titleInputRef.current : labelInputRef.current;
    } else if (currentField === 'description') {
      ref = descriptionInputRef.current;
    } else {
      ref = mediaTitleInputRef.current;
    }

    if (ref) {
      ref.focus();
      const selection = window.getSelection();
      if (selection && selection.rangeCount > 0) {
        const range = selection.getRangeAt(0);
        range.deleteContents();
        range.insertNode(element);
        

        range.setStartAfter(element);
        range.setEndAfter(element);
        selection.removeAllRanges();
        selection.addRange(range);
      } else {
        ref.appendChild(element);
      }
      
      if (currentField === 'label') {
        onUpdate({ label: ref.innerHTML });
      } else if (currentField === 'description') {
        onUpdate({ description: ref.innerHTML });
      } else {
        onUpdate({ label: ref.innerHTML });
      }
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (uploadedImage && uploadedImage.startsWith('blob:')) {
        URL.revokeObjectURL(uploadedImage);
      }

      const blobUrl = URL.createObjectURL(file);
      setUploadedImage(blobUrl);
    }
  };

  const handleAddImage = () => {
    if (imageUrl || uploadedImage) {

      if (isMediaType) {
        onUpdate({ mediaUrl: imageUrl || uploadedImage || '' });
      } else {
    
        onUpdate({ inlineImage: imageUrl || uploadedImage || '' });
      }
      setShowImageModal(false);
      setImageUrl('');
      setUploadedImage(null);
    }
  };

  React.useEffect(() => {
    return () => {
      if (uploadedImage && uploadedImage.startsWith('blob:')) {
        URL.revokeObjectURL(uploadedImage);
      }
    };
  }, [uploadedImage]);

  return (
    <>
    <div
      onClick={onActivate}
      className={`bg-white rounded-2xl border-2 transition-all duration-300 cursor-pointer ${
        isActive ? 'border-blue-500 shadow-xl shadow-blue-100' : 'border-gray-200 hover:border-blue-300 hover:shadow-lg'
      }`}
    >
      <div className="p-6">
       
        {isTitleType ? (
          <div className="space-y-3">
            <div>
              <div
                ref={titleInputRef as any}
                contentEditable
                suppressContentEditableWarning
                onInput={(e) => onUpdate({ label: e.currentTarget.innerHTML })}
                onFocus={() => {
                  setShowFormattingTitle(true);
                  checkActiveFormats();
                }}
                onBlur={() => setTimeout(() => setShowFormattingTitle(false), 200)}
                onMouseUp={checkActiveFormats}
                onKeyUp={checkActiveFormats}
                className="w-full text-2xl font-normal text-gray-800 bg-transparent border-b border-transparent hover:border-gray-300 focus:border-blue-600 focus:outline-none pb-2 min-h-[36px] empty:before:content-[attr(data-placeholder)] empty:before:text-gray-400 cursor-text"
                data-placeholder="Untitled Title"
                onClick={(e) => e.stopPropagation()}
                style={{ outline: 'none' }}
              />
              
              {showFormattingTitle && (
                <div className="flex items-center gap-1 px-3 py-2 bg-blue-50 rounded-lg mt-2 shadow-sm">
                  <button
                    onMouseDown={(e) => {
                      e.preventDefault();
                      applyFormatting('bold', 'label');
                    }}
                    className={`p-2 rounded-lg transition-all duration-200 ${
                      activeFormats.has('bold') ? 'bg-blue-500 text-white shadow-md' : 'text-gray-600 hover:bg-white'
                    }`}
                    title="Bold"
                  >
                    <Bold size={16} />
                  </button>
                  <button
                    onMouseDown={(e) => {
                      e.preventDefault();
                      applyFormatting('italic', 'label');
                    }}
                    className={`p-2 rounded-lg transition-all duration-200 ${
                      activeFormats.has('italic') ? 'bg-blue-500 text-white shadow-md' : 'text-gray-600 hover:bg-white'
                    }`}
                    title="Italic"
                  >
                    <Italic size={16} />
                  </button>
                  <button
                    onMouseDown={(e) => {
                      e.preventDefault();
                      applyFormatting('underline', 'label');
                    }}
                    className={`p-2 rounded-lg transition-all duration-200 ${
                      activeFormats.has('underline') ? 'bg-blue-500 text-white shadow-md' : 'text-gray-600 hover:bg-white'
                    }`}
                    title="Underline"
                  >
                    <Underline size={16} />
                  </button>
                  <button
                    onMouseDown={(e) => {
                      e.preventDefault();
                      applyFormatting('link', 'label');
                    }}
                    className={`p-2 rounded-lg transition-all duration-200 ${
                      activeFormats.has('link') ? 'bg-blue-500 text-white shadow-md' : 'text-gray-600 hover:bg-white'
                    }`}
                    title="Insert link"
                  >
                    <LinkIcon size={16} />
                  </button>
                </div>
              )}
            </div>
            <div>
              <div
                ref={descriptionInputRef as any}
                contentEditable
                suppressContentEditableWarning
                onInput={(e) => onUpdate({ description: e.currentTarget.innerHTML })}
                onFocus={() => {
                  setShowFormattingDescription(true);
                  checkActiveFormats();
                }}
                onBlur={() => setTimeout(() => setShowFormattingDescription(false), 200)}
                onMouseUp={checkActiveFormats}
                onKeyUp={checkActiveFormats}
                className="w-full text-sm text-gray-600 bg-transparent border-b border-transparent hover:border-gray-300 focus:border-blue-600 focus:outline-none pb-1 min-h-[24px] empty:before:content-[attr(data-placeholder)] empty:before:text-gray-400 cursor-text"
                data-placeholder="Description (optional)"
                onClick={(e) => e.stopPropagation()}
                style={{ outline: 'none' }}
              />
            
              {showFormattingDescription && (
                <div className="flex items-center gap-1 px-3 py-2 bg-blue-50 rounded-lg mt-2 shadow-sm">
                  <button
                    onMouseDown={(e) => {
                      e.preventDefault();
                      applyFormatting('bold', 'description');
                    }}
                    className={`p-2 rounded-lg transition-all duration-200 ${
                      activeFormats.has('bold') ? 'bg-blue-500 text-white shadow-md' : 'text-gray-600 hover:bg-white'
                    }`}
                    title="Bold"
                  >
                    <Bold size={16} />
                  </button>
                  <button
                    onMouseDown={(e) => {
                      e.preventDefault();
                      applyFormatting('italic', 'description');
                    }}
                    className={`p-2 rounded-lg transition-all duration-200 ${
                      activeFormats.has('italic') ? 'bg-blue-500 text-white shadow-md' : 'text-gray-600 hover:bg-white'
                    }`}
                    title="Italic"
                  >
                    <Italic size={16} />
                  </button>
                  <button
                    onMouseDown={(e) => {
                      e.preventDefault();
                      applyFormatting('underline', 'description');
                    }}
                    className={`p-2 rounded-lg transition-all duration-200 ${
                      activeFormats.has('underline') ? 'bg-blue-500 text-white shadow-md' : 'text-gray-600 hover:bg-white'
                    }`}
                    title="Underline"
                  >
                    <Underline size={16} />
                  </button>
                  <button
                    onMouseDown={(e) => {
                      e.preventDefault();
                      applyFormatting('link', 'description');
                    }}
                    className={`p-2 rounded-lg transition-all duration-200 ${
                      activeFormats.has('link') ? 'bg-blue-500 text-white shadow-md' : 'text-gray-600 hover:bg-white'
                    }`}
                    title="Insert link"
                  >
                    <LinkIcon size={16} />
                  </button>
                </div>
              )}
            </div>
            {isActive && (
              <div className="flex justify-end pt-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete();
                  }}
                  className="p-2 text-gray-600 hover:bg-gray-100 rounded cursor-pointer"
                  title="Delete"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            )}
          </div>
        ) : isMediaType ? (
       
          <div className="space-y-3">
           
            {isActive && (
              <div className="flex justify-center mb-2 -mt-2">
                <div className="flex gap-1 cursor-move">
                  <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                  <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                  <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                  <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                  <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                  <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between mb-3">
              <div className="flex-1">
                <div
                  ref={mediaTitleInputRef as any}
                  contentEditable
                  suppressContentEditableWarning
                  onInput={(e) => onUpdate({ label: e.currentTarget.innerHTML })}
                  onFocus={() => {
                    setShowFormattingMediaTitle(true);
                    checkActiveFormats();
                  }}
                  onBlur={() => setTimeout(() => setShowFormattingMediaTitle(false), 200)}
                  onMouseUp={checkActiveFormats}
                  onKeyUp={checkActiveFormats}
                  className="w-full text-base text-gray-700 bg-transparent border-b border-transparent hover:border-gray-300 focus:border-blue-600 focus:outline-none pb-1 min-h-[28px] empty:before:content-[attr(data-placeholder)] empty:before:text-gray-400 cursor-text"
                  data-placeholder={question.type === 'image' ? 'Image title' : 'Video title'}
                  onClick={(e) => e.stopPropagation()}
                  style={{ outline: 'none' }}
                />
               
                {showFormattingMediaTitle && (
                  <div className="flex items-center gap-1 px-3 py-2 bg-blue-50 rounded-lg mt-2 shadow-sm">
                    <button
                      onMouseDown={(e) => {
                        e.preventDefault();
                        applyFormatting('bold', 'mediaTitle');
                      }}
                      className={`p-2 rounded-lg transition-all duration-200 ${
                        activeFormats.has('bold') ? 'bg-blue-500 text-white shadow-md' : 'text-gray-600 hover:bg-white'
                      }`}
                      title="Bold"
                    >
                      <Bold size={16} />
                    </button>
                    <button
                      onMouseDown={(e) => {
                        e.preventDefault();
                        applyFormatting('italic', 'mediaTitle');
                      }}
                      className={`p-2 rounded-lg transition-all duration-200 ${
                        activeFormats.has('italic') ? 'bg-blue-500 text-white shadow-md' : 'text-gray-600 hover:bg-white'
                      }`}
                      title="Italic"
                    >
                      <Italic size={16} />
                    </button>
                    <button
                      onMouseDown={(e) => {
                        e.preventDefault();
                        applyFormatting('underline', 'mediaTitle');
                      }}
                      className={`p-2 rounded-lg transition-all duration-200 ${
                        activeFormats.has('underline') ? 'bg-blue-500 text-white shadow-md' : 'text-gray-600 hover:bg-white'
                      }`}
                      title="Underline"
                    >
                      <Underline size={16} />
                    </button>
                    <button
                      onMouseDown={(e) => {
                        e.preventDefault();
                        applyFormatting('link', 'mediaTitle');
                      }}
                      className={`p-2 rounded-lg transition-all duration-200 ${
                        activeFormats.has('link') ? 'bg-blue-500 text-white shadow-md' : 'text-gray-600 hover:bg-white'
                      }`}
                      title="Insert link"
                    >
                      <LinkIcon size={16} />
                    </button>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2 ml-4">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDuplicate();
                  }}
                  className="p-2 text-gray-600 hover:bg-gray-100 rounded cursor-pointer"
                  title="Duplicate"
                >
                  <Copy size={20} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete();
                  }}
                  className="p-2 text-gray-600 hover:bg-gray-100 rounded cursor-pointer"
                  title="Delete"
                >
                  <Trash2 size={20} />
                </button>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowMenu(!showMenu);
                  }}
                  className="p-2 text-gray-600 hover:bg-gray-100 rounded cursor-pointer"
                >
                  <MoreVertical size={20} />
                </button>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-3">
              <input
                type="text"
                value={question.mediaUrl || ''}
                onChange={(e) => onUpdate({ mediaUrl: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:border-blue-600 focus:outline-none mb-3"
                placeholder={question.type === 'image' ? 'Enter image URL or click to upload' : 'Enter YouTube/video URL or click to upload'}
                onClick={(e) => {
                  e.stopPropagation();
                  if (!question.mediaUrl) {
                    setShowImageModal(true);
                  }
                }}
              />
              {question.mediaUrl && (
                <div className="relative">
                  {question.type === 'image' ? (
                    <img 
                      src={question.mediaUrl} 
                      alt="Preview" 
                      className="w-full max-h-96 object-contain rounded border border-gray-200"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%23f0f0f0" width="200" height="200"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dy=".3em" fill="%23999"%3EInvalid URL%3C/text%3E%3C/svg%3E';
                      }}
                    />
                  ) : (
                    <div className="aspect-video bg-gray-100 rounded border border-gray-200 flex items-center justify-center">
                      <p className="text-sm text-gray-500">Video: {question.mediaUrl}</p>
                    </div>
                  )}
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowImageModal(true);
                    }}
                    className="absolute top-2 left-2 p-2 bg-white rounded-full shadow hover:bg-gray-100 cursor-pointer"
                  >
                    <MoreVertical size={16} />
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <>
       
        {isActive && (
          <div className="flex justify-center mb-2 -mt-2">
            <div className="flex gap-1 cursor-move">
              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
            </div>
          </div>
        )}

        <div className="flex gap-4">
         
          <div className="flex-1">
        
            <div className="flex items-start gap-4 mb-2">
              <div className="flex-1">
                <div
                  ref={labelInputRef as any}
                  contentEditable
                  suppressContentEditableWarning
                  onInput={(e) => {
                    const html = e.currentTarget.innerHTML;
                    onUpdate({ label: html });
                  }}
                  onFocus={() => {
                    setShowFormattingLabel(true);
                    checkActiveFormats();
                  }}
                  onBlur={() => setTimeout(() => setShowFormattingLabel(false), 200)}
                  onMouseUp={checkActiveFormats}
                  onKeyUp={checkActiveFormats}
                  className="w-full text-sm bg-gray-50 border-b border-gray-300 focus:border-blue-600 focus:outline-none px-3 py-2 rounded-t min-h-[40px] empty:before:content-[attr(data-placeholder)] empty:before:text-gray-400 cursor-text"
                  data-placeholder="Untitled Question"
                  onClick={(e) => e.stopPropagation()}
                  style={{ outline: 'none' }}
                />
                
                {showFormattingLabel && (
                  <div className="flex items-center gap-1 px-3 py-2 bg-blue-50 rounded-lg shadow-sm">
                    <button
                      onMouseDown={(e) => {
                        e.preventDefault();
                        applyFormatting('bold', 'label');
                      }}
                      className={`p-2 rounded-lg transition-all duration-200 ${
                        activeFormats.has('bold') ? 'bg-blue-500 text-white shadow-md' : 'text-gray-600 hover:bg-white'
                      }`}
                      title="Bold"
                    >
                      <Bold size={16} />
                    </button>
                    <button
                      onMouseDown={(e) => {
                        e.preventDefault();
                        applyFormatting('italic', 'label');
                      }}
                      className={`p-2 rounded-lg transition-all duration-200 ${
                        activeFormats.has('italic') ? 'bg-blue-500 text-white shadow-md' : 'text-gray-600 hover:bg-white'
                      }`}
                      title="Italic"
                    >
                      <Italic size={16} />
                    </button>
                    <button
                      onMouseDown={(e) => {
                        e.preventDefault();
                        applyFormatting('underline', 'label');
                      }}
                      className={`p-2 rounded-lg transition-all duration-200 ${
                        activeFormats.has('underline') ? 'bg-blue-500 text-white shadow-md' : 'text-gray-600 hover:bg-white'
                      }`}
                      title="Underline"
                    >
                      <Underline size={16} />
                    </button>
                    <button
                      onMouseDown={(e) => {
                        e.preventDefault();
                        applyFormatting('link', 'label');
                      }}
                      className={`p-2 rounded-lg transition-all duration-200 ${
                        activeFormats.has('link') ? 'bg-blue-500 text-white shadow-md' : 'text-gray-600 hover:bg-white'
                      }`}
                      title="Insert link"
                    >
                      <LinkIcon size={16} />
                    </button>
                  </div>
                )}
              </div>

              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setShowImageModal(true);
                }}
                className="p-2 text-gray-500 hover:bg-gray-100 rounded cursor-pointer"
              >
                <ImageIcon size={20} />
              </button>

              <select
                value={question.type}
                onChange={(e) => handleTypeChange(e.target.value as FieldType)}
                className="text-sm text-gray-700 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white min-w-[160px] cursor-pointer"
                onClick={(e) => e.stopPropagation()}
              >
                {fieldTypes.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.icon} {type.label}
                  </option>
                ))}
              </select>
            </div>

            {question.inlineImage && !isMediaType && (
              <div className="mb-4 relative">
                <img 
                  src={question.inlineImage} 
                  alt="Question image" 
                  className="w-full max-h-64 object-contain rounded border border-gray-200"
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onUpdate({ inlineImage: undefined });
                  }}
                  className="absolute top-2 right-2 p-1 bg-white rounded-full shadow hover:bg-gray-100 cursor-pointer cursor-pointer"
                  title="Remove image"
                >
                  <X size={16} />
                </button>
              </div>
            )}

            {showOptions && (
              <div className="space-y-3">
                {question.options?.map((option, index) => (
                  <div key={index} className="flex items-center gap-3">
              
                    {question.type === 'radio' && (
                      <div className="w-5 h-5 rounded-full border-2 border-gray-400 flex-shrink-0"></div>
                    )}
                    {question.type === 'checkbox' && (
                      <div className="w-5 h-5 rounded border-2 border-gray-400 flex-shrink-0"></div>
                    )}
                    {question.type === 'select' && (
                      <span className="text-gray-500 text-sm w-5 flex-shrink-0">{index + 1}.</span>
                    )}

                    <input
                      type="text"
                      value={option.label}
                      onChange={(e) => handleUpdateOption(index, e.target.value)}
                      className="flex-1 text-sm border-b border-transparent hover:border-gray-300 focus:border-blue-600 focus:outline-none px-2 py-1"
                      placeholder={`Option ${index + 1}`}
                      onClick={(e) => e.stopPropagation()}
                    />

                    {question.options && question.options.length > 1 && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemoveOption(index);
                        }}
                        className="p-1 text-gray-400 hover:text-gray-600"
                      >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </button>
                    )}
                  </div>
                ))}

                <div className="flex items-center gap-3">
                  {question.type === 'radio' && (
                    <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex-shrink-0"></div>
                  )}
                  {question.type === 'checkbox' && (
                    <div className="w-5 h-5 rounded border-2 border-gray-300 flex-shrink-0"></div>
                  )}
                  {question.type === 'select' && (
                    <span className="text-gray-400 text-sm w-5 flex-shrink-0">{(question.options?.length || 0) + 1}.</span>
                  )}

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddOption();
                    }}
                    className="text-sm text-gray-500 hover:text-gray-700 px-2 py-1"
                  >
                    Add option
                  </button>

                  {question.type !== 'select' && (
                    <>
                      <span className="text-gray-400">or</span>
                      {!question.hasOtherOption ? (
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddOther();
                          }}
                          className="text-sm text-blue-600 hover:text-blue-700"
                        >
                          add "Other"
                        </button>
                      ) : (
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveOther();
                          }}
                          className="text-sm text-red-600 hover:text-red-700"
                        >
                          remove "Other"
                        </button>
                      )}
                    </>
                  )}
                </div>

                {question.hasOtherOption && (
                  <div className="flex items-center gap-3 pt-2">
                    {question.type === 'radio' && (
                      <div className="w-5 h-5 rounded-full border-2 border-gray-400 flex-shrink-0"></div>
                    )}
                    {question.type === 'checkbox' && (
                      <div className="w-5 h-5 rounded border-2 border-gray-400 flex-shrink-0"></div>
                    )}
                    <span className="text-sm text-gray-600">Other:</span>
                    <div className="flex-1 border-b border-gray-300 pb-1">
                      <span className="text-sm text-gray-400 italic">User can type their own answer</span>
                    </div>
                  </div>
                )}

              </div>
            )}

            {!showOptions && (
              <div className="mt-4">
                {question.type === 'text' && (
                  <div className="text-sm text-gray-400 border-b border-gray-300 pb-2 w-1/2">
                    Short answer text
                  </div>
                )}
                {question.type === 'number' && (
                  <div className="text-sm text-gray-400 border-b border-gray-300 pb-2 w-1/2">
                    Number
                  </div>
                )}
                {question.type === 'textarea' && (
                  <div className="text-sm text-gray-400 border-b border-gray-300 pb-2">
                    Long answer text
                  </div>
                )}
                {question.type === 'date' && (
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <span>Month, Day, Year</span>
                  </div>
                )}
                {question.type === 'time' && (
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <span>Time</span>
                  </div>
                )}
                {question.type === 'file' && (
                  <div className="space-y-4">
                  
                    <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                      </svg>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-blue-900 mb-1">File upload question</p>
                        <p className="text-xs text-blue-700">
                          Users will be able to upload files when they fill out this form. Configure the upload settings below.
                        </p>
                      </div>
                    </div>

                
                    <div className="space-y-4">
                     
                      <div className="flex items-center justify-between py-2">
                        <span className="text-sm text-gray-700">Allow only specific file types</span>
                        <label className="relative inline-block w-11 h-6 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={question.fileConfig?.allowSpecificTypes || false}
                            onChange={(e) => {
                              e.stopPropagation();
                              onUpdate({
                                fileConfig: {
                                  ...question.fileConfig!,
                                  allowSpecificTypes: e.target.checked
                                }
                              });
                            }}
                            className="sr-only peer"
                            onClick={(e) => e.stopPropagation()}
                          />
                          <div className="w-11 h-6 bg-gray-300 rounded-full peer-checked:bg-blue-600 transition-colors"></div>
                          <div className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform peer-checked:translate-x-5"></div>
                        </label>
                      </div>

                      {question.fileConfig?.allowSpecificTypes && (
                        <div className="grid grid-cols-2 gap-x-8 gap-y-3">
                          {[
                            { label: 'Document', value: 'document' },
                            { label: 'Presentation', value: 'presentation' },
                            { label: 'Spreadsheet', value: 'spreadsheet' },
                            { label: 'Drawing', value: 'drawing' },
                            { label: 'PDF', value: 'pdf' },
                            { label: 'Image', value: 'image' },
                            { label: 'Video', value: 'video' },
                            { label: 'Audio', value: 'audio' }
                          ].map((type) => (
                            <label key={type.value} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={question.fileConfig?.allowedTypes?.includes(type.value) || false}
                                onChange={(e) => {
                                  e.stopPropagation();
                                  const currentTypes = question.fileConfig?.allowedTypes || [];
                                  const newTypes = e.target.checked
                                    ? [...currentTypes, type.value]
                                    : currentTypes.filter(t => t !== type.value);
                                  onUpdate({
                                    fileConfig: {
                                      ...question.fileConfig!,
                                      allowedTypes: newTypes
                                    }
                                  });
                                }}
                                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                                onClick={(e) => e.stopPropagation()}
                              />
                              <span>{type.label}</span>
                            </label>
                          ))}
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-4">
                        <span className="text-sm text-gray-700">Maximum number of files</span>
                        <select
                          value={question.fileConfig?.maxFiles || 1}
                          onChange={(e) => {
                            e.stopPropagation();
                            onUpdate({
                              fileConfig: {
                                ...question.fileConfig!,
                                maxFiles: parseInt(e.target.value)
                              }
                            });
                          }}
                          className="px-3 py-1.5 border border-gray-300 rounded bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 cursor-pointer"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {[1, 2, 3, 4, 5, 10].map((num) => (
                            <option key={num} value={num}>{num}</option>
                          ))}
                        </select>
                      </div>

                    
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Maximum file size</span>
                        <select
                          value={question.fileConfig?.maxFileSize || 10}
                          onChange={(e) => {
                            e.stopPropagation();
                            onUpdate({
                              fileConfig: {
                                ...question.fileConfig!,
                                maxFileSize: parseInt(e.target.value)
                              }
                            });
                          }}
                          className="px-3 py-1.5 border border-gray-300 rounded bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 cursor-pointer"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <option value="1">1 MB</option>
                          <option value="10">10 MB</option>
                          <option value="100">100 MB</option>
                          <option value="1024">1 GB</option>
                          <option value="10240">10 GB</option>
                        </select>
                      </div>

                    
                    </div>
                  </div>
                )}
                {question.type === 'scale' && (
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-600">1</span>
                      {[1, 2, 3, 4, 5].map((num) => (
                        <div key={num} className="w-5 h-5 rounded-full border-2 border-gray-400"></div>
                      ))}
                      <span className="text-gray-600">5</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDuplicate();
              }}
              className="p-2 text-gray-600 hover:bg-gray-100 rounded cursor-pointer"
              title="Duplicate"
            >
              <Copy size={20} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }}
              className="p-2 text-gray-600 hover:bg-gray-100 rounded cursor-pointer"
              title="Delete"
            >
              <Trash2 size={20} />
            </button>
            <div className="w-px h-6 bg-gray-300 mx-1"></div>
            <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer px-2">
              <span>Required</span>
              <div className="relative">
                <input
                  type="checkbox"
                  checked={question.isRequired}
                  onChange={(e) => {
                    e.stopPropagation();
                    onUpdate({ isRequired: e.target.checked });
                  }}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-gray-300 rounded-full peer-checked:bg-blue-600 transition-colors"></div>
                <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-4"></div>
              </div>
            </label>
            <div className="relative">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setShowMenu(!showMenu);
                }}
                className="p-2 text-gray-600 hover:bg-gray-100 rounded cursor-pointer"
              >
                <MoreVertical size={20} />
              </button>
              {showMenu && (
                <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg py-1 min-w-[150px] z-10">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Description
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowMenu(false);
                      onDuplicate();
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Duplicate
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowMenu(false);
                      onDelete();
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
        </>
        )}
      </div>

      {showImageModal && (
        <div 
          className="fixed inset-0 backdrop-blur-sm bg-white/30 flex items-center justify-center z-50"
          onClick={(e) => {
            e.stopPropagation();
            setShowImageModal(false);
          }}
        >
          <div 
            className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800">
                {isMediaType ? `Add ${question.type === 'image' ? 'Image' : 'Video'}` : 'Add Image to Question'}
              </h3>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowImageModal(false);
                }}
                className="p-1 text-gray-400 hover:text-gray-600 rounded"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-4">
          
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {isMediaType && question.type === 'video' ? 'Video URL' : 'Image URL'}
                </label>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder={isMediaType && question.type === 'video' ? 'https://youtube.com/...' : 'https://example.com/image.jpg'}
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
                  Upload {isMediaType && question.type === 'video' ? 'Video' : 'Image'}
                </label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept={isMediaType && question.type === 'video' ? 'video/*' : 'image/*'}
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded hover:border-blue-600 hover:bg-blue-50 transition-colors text-sm text-gray-600"
                >
                  Click to upload or drag and drop
                </button>
                {uploadedImage && (
                  <div className="mt-3">
                    {isMediaType && question.type === 'video' ? (
                      <video src={uploadedImage} controls className="w-full h-32 rounded" />
                    ) : (
                      <img src={uploadedImage} alt="Preview" className="w-full h-32 object-cover rounded" />
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 p-4 border-t border-gray-200">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowImageModal(false);
                  setImageUrl('');
                  setUploadedImage(null);
                }}
                className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
              >
                Cancel
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleAddImage();
                }}
                disabled={!imageUrl && !uploadedImage}
                className="px-4 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Add {isMediaType && question.type === 'video' ? 'Video' : 'Image'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>

      <LinkModal
        isOpen={showLinkModal}
        onClose={() => setShowLinkModal(false)}
        onInsert={handleInsertLink}
        selectedText={selectedText}
      />
    </>
  );
}
