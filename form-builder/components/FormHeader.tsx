'use client';

import { useState, useRef } from 'react';
import { Bold, Italic, Underline, Link as LinkIcon } from 'lucide-react';
import React from 'react';
import LinkModal from './LinkModal';

interface FormHeaderProps {
  title: string;
  description: string;
  onUpdateTitle: (title: string) => void;
  onUpdateDescription: (description: string) => void;
}

export default function FormHeader({ title, description, onUpdateTitle, onUpdateDescription }: FormHeaderProps) {
  const [showFormattingTitle, setShowFormattingTitle] = useState(false);
  const [showFormattingDescription, setShowFormattingDescription] = useState(false);
  const [activeFormats, setActiveFormats] = useState<Set<string>>(new Set());
  const [showLinkModal, setShowLinkModal] = useState(false);
  const [selectedText, setSelectedText] = useState('');
  const [currentField, setCurrentField] = useState<'title' | 'description'>('title');
  const titleInputRef = useRef<HTMLDivElement>(null);
  const descriptionInputRef = useRef<HTMLDivElement>(null);


  React.useEffect(() => {
    if (titleInputRef.current && titleInputRef.current.innerHTML !== title) {
      titleInputRef.current.innerHTML = title;
    }
  }, [title]);

  React.useEffect(() => {
    if (descriptionInputRef.current && descriptionInputRef.current.innerHTML !== description) {
      descriptionInputRef.current.innerHTML = description;
    }
  }, [description]);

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
        setCurrentField(document.activeElement === titleInputRef.current ? 'title' : 'description');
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
      onUpdateTitle(titleInputRef.current.innerHTML);
    }
    if (descriptionInputRef.current && document.activeElement === descriptionInputRef.current) {
      onUpdateDescription(descriptionInputRef.current.innerHTML);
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

    const ref = currentField === 'title' ? titleInputRef : descriptionInputRef;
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
      

      if (currentField === 'title') {
        onUpdateTitle(ref.current.innerHTML);
      } else {
        onUpdateDescription(ref.current.innerHTML);
      }
    }
  };

  return (
    <>
    <div className="bg-white rounded-2xl border-2 border-gray-100 overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">

      <div className="h-3 bg-gradient-to-r from-blue-500 to-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
      </div>
      
      <div className="p-6">
        <div>
          <div
            ref={titleInputRef as any}
            contentEditable
            suppressContentEditableWarning
            onInput={(e) => onUpdateTitle(e.currentTarget.innerHTML)}
            onFocus={() => {
              setShowFormattingTitle(true);
              checkActiveFormats();
            }}
            onBlur={() => setTimeout(() => setShowFormattingTitle(false), 200)}
            onMouseUp={checkActiveFormats}
            onKeyUp={checkActiveFormats}
            className="w-full text-[32px] font-semibold text-gray-800 bg-transparent border-b-2 border-transparent hover:border-b-2 hover:border-gray-200 focus:border-b-2 focus:border-blue-500 focus:outline-none pb-2 mb-3 min-h-[44px] empty:before:content-[attr(data-placeholder)] empty:before:text-gray-400 transition-all duration-200"
            data-placeholder="Untitled form"
            style={{ outline: 'none' }}
          />
       
          {showFormattingTitle && (
            <div className="flex items-center gap-1 px-3 py-2 bg-blue-50 rounded-lg mb-3 shadow-sm">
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
            onInput={(e) => onUpdateDescription(e.currentTarget.innerHTML)}
            onFocus={() => {
              setShowFormattingDescription(true);
              checkActiveFormats();
            }}
            onBlur={() => setTimeout(() => setShowFormattingDescription(false), 200)}
            onMouseUp={checkActiveFormats}
            onKeyUp={checkActiveFormats}
            className="w-full text-sm text-gray-600 bg-transparent border-b border-transparent hover:border-b hover:border-gray-200 focus:border-b-2 focus:border-blue-500 focus:outline-none pb-1 min-h-[28px] empty:before:content-[attr(data-placeholder)] empty:before:text-gray-400 transition-all duration-200"
            data-placeholder="Form description"
            style={{ outline: 'none' }}
          />
  
          {showFormattingDescription && (
            <div className="flex items-center gap-1 px-3 py-2 bg-blue-50 rounded-lg mt-2 shadow-sm">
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
