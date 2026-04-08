'use client';

import { Group, Field } from '@/types/form';
import { Trash2, Plus, Bold, Italic, Underline, Link as LinkIcon } from 'lucide-react';
import QuestionCard from './QuestionCard';
import { useState, useRef } from 'react';
import React from 'react';
import LinkModal from './LinkModal';

interface SectionCardProps {
  group: Group;
  groupIndex: number;
  totalSections: number;
  allGroups: Group[];
  activeQuestionKey: string | null;
  onUpdateGroup: (updates: Partial<Group>) => void;
  onDeleteGroup: () => void;
  onAddQuestion: () => void;
  onUpdateQuestion: (fieldIndex: number, updates: Partial<Field>) => void;
  onDuplicateQuestion: (fieldIndex: number) => void;
  onDeleteQuestion: (fieldIndex: number) => void;
  onActivateQuestion: (fieldKey: string) => void;
}

export default function SectionCard({
  group,
  groupIndex,
  totalSections,
  allGroups,
  activeQuestionKey,
  onUpdateGroup,
  onDeleteGroup,
  onAddQuestion,
  onUpdateQuestion,
  onDuplicateQuestion,
  onDeleteQuestion,
  onActivateQuestion
}: SectionCardProps) {
  const [showFormattingTitle, setShowFormattingTitle] = useState(false);
  const [showFormattingDescription, setShowFormattingDescription] = useState(false);
  const [activeFormats, setActiveFormats] = useState<Set<string>>(new Set());
  const [isInitialized, setIsInitialized] = useState(false);
  const [showLinkModal, setShowLinkModal] = useState(false);
  const [selectedText, setSelectedText] = useState('');
  const [currentField, setCurrentField] = useState<'label' | 'description'>('label');
  const titleInputRef = useRef<HTMLDivElement>(null);
  const descriptionInputRef = useRef<HTMLDivElement>(null);
  const isLastSection = groupIndex === totalSections - 1;


  React.useEffect(() => {
    if (!isInitialized) {
      if (titleInputRef.current && group.label) {
        titleInputRef.current.innerHTML = group.label;
      }
      if (descriptionInputRef.current && group.description) {
        descriptionInputRef.current.innerHTML = group.description;
      }
      setIsInitialized(true);
    }
  }, [isInitialized, group.label, group.description]);

  const checkActiveFormats = () => {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) {
      setActiveFormats(new Set());
      return;
    }

    const formats = new Set<string>();
    let node = selection.anchorNode;
    
    while (node && node !== titleInputRef.current && node !== descriptionInputRef.current) {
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

  const applyFormatting = (format: string) => {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return;
    
    const range = selection.getRangeAt(0);
    const isActive = activeFormats.has(format);
    
    if (isActive) {
      let node = selection.anchorNode;
      while (node && node !== titleInputRef.current && node !== descriptionInputRef.current) {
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
      
        const text = range.toString();
        setSelectedText(text);
        setCurrentField(document.activeElement === titleInputRef.current ? 'label' : 'description');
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
    
    if (titleInputRef.current && document.activeElement === titleInputRef.current) {
      onUpdateGroup({ label: titleInputRef.current.innerHTML });
    }
    if (descriptionInputRef.current && document.activeElement === descriptionInputRef.current) {
      onUpdateGroup({ description: descriptionInputRef.current.innerHTML });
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

    const ref = currentField === 'label' ? titleInputRef : descriptionInputRef;
    if (ref.current) {
      ref.current.focus();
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
    
        ref.current.appendChild(element);
      }
      
      if (currentField === 'label') {
        onUpdateGroup({ label: ref.current.innerHTML });
      } else {
        onUpdateGroup({ description: ref.current.innerHTML });
      }
    }
  };
  
  return (
    <>
    <div className="space-y-3">

      <div className="bg-gradient-to-br from-white to-blue-50 rounded-2xl border-2 border-blue-200 shadow-lg hover:shadow-xl transition-shadow duration-300 p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div>
              <div
                ref={titleInputRef as any}
                contentEditable
                suppressContentEditableWarning
                onInput={(e) => onUpdateGroup({ label: e.currentTarget.innerHTML })}
                onFocus={() => {
                  setShowFormattingTitle(true);
                  checkActiveFormats();
                }}
                onBlur={() => setTimeout(() => setShowFormattingTitle(false), 200)}
                onMouseUp={checkActiveFormats}
                onKeyUp={checkActiveFormats}
                className="w-full text-xl font-normal bg-transparent border-b border-transparent hover:border-gray-300 focus:border-blue-600 focus:outline-none pb-2 mb-2 min-h-[32px] empty:before:content-[attr(data-placeholder)] empty:before:text-gray-400 cursor-text"
                data-placeholder="Section title"
                style={{ outline: 'none' }}
              />
              {showFormattingTitle && (
                <div className="flex items-center gap-1 px-3 py-2 bg-blue-50 rounded-lg shadow-sm mb-2">
                  <button
                    onMouseDown={(e) => {
                      e.preventDefault();
                      applyFormatting('bold');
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
                      applyFormatting('italic');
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
                      applyFormatting('underline');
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
                      applyFormatting('link');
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
                onInput={(e) => onUpdateGroup({ description: e.currentTarget.innerHTML })}
                onFocus={() => {
                  setShowFormattingDescription(true);
                  checkActiveFormats();
                }}
                onBlur={() => setTimeout(() => setShowFormattingDescription(false), 200)}
                onMouseUp={checkActiveFormats}
                onKeyUp={checkActiveFormats}
                className="w-full text-sm text-gray-600 bg-transparent border-b border-transparent hover:border-gray-300 focus:border-blue-600 focus:outline-none pb-1 min-h-[24px] empty:before:content-[attr(data-placeholder)] empty:before:text-gray-400 cursor-text"
                data-placeholder="Section description (optional)"
                style={{ outline: 'none' }}
              />
              {showFormattingDescription && (
                <div className="flex items-center gap-1 px-3 py-2 bg-blue-50 rounded-lg shadow-sm mt-1">
                  <button
                    onMouseDown={(e) => {
                      e.preventDefault();
                      applyFormatting('bold');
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
                      applyFormatting('italic');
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
                      applyFormatting('underline');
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
                      applyFormatting('link');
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
          </div>
          {groupIndex > 0 && (
            <button
              onClick={onDeleteGroup}
              className="ml-4 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors cursor-pointer"
            >
              <Trash2 size={20} />
            </button>
          )}
        </div>

        <div className="space-y-3">
          <label className="flex items-center text-sm text-gray-600 cursor-pointer">
            <input
              type="checkbox"
              checked={group.isRepeatable}
              onChange={(e) => onUpdateGroup({ isRepeatable: e.target.checked })}
              className="mr-2 w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
            />
            Repeatable section
          </label>

       
          <div className="pt-3 border-t border-gray-200">
            <div className="flex items-center gap-3 text-sm text-gray-600">
              <span>After section {groupIndex + 1}</span>
              <select
                value={group.navigationAfter || 'next'}
                onChange={(e) => onUpdateGroup({ navigationAfter: e.target.value })}
                className="px-3 py-1.5 border border-gray-300 rounded bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
              >
                {!isLastSection && <option value="next">Continue to next section</option>}
                <option value="submit">Submit form</option>
                {allGroups.map((g, idx) => 
                  idx !== groupIndex && (
                    <option key={g.key} value={g.key}>
                      Go to section {idx + 1}
                    </option>
                  )
                )}
              </select>
            </div>
          </div>
        </div>
      </div>


      {group.fields.map((field, fieldIndex) => (
        <QuestionCard
          key={field.key}
          question={field}
          index={fieldIndex}
          isActive={activeQuestionKey === field.key}
          onActivate={() => onActivateQuestion(field.key)}
          onDeactivate={() => onActivateQuestion('')}
          onUpdate={(updates) => onUpdateQuestion(fieldIndex, updates)}
          onDuplicate={() => onDuplicateQuestion(fieldIndex)}
          onDelete={() => onDeleteQuestion(fieldIndex)}
        />
      ))}

      <button
        onClick={onAddQuestion}
        className="w-full py-3 bg-white border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-all text-sm font-medium flex items-center justify-center gap-2 cursor-pointer"
      >
        <Plus size={18} />
        Add question
      </button>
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
