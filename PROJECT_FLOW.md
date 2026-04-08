# Saransa Form Builder - Project Flow Documentation

## Overview

Saransa Form Builder is a Next.js-based dynamic form creation tool that allows users to build complex, multi-section forms with various field types. Forms are stored in browser localStorage and can be exported as JSON, previewed, and filled out with response tracking.

## Tech Stack

- Next.js 16.1.6 (React 19.2.3)
- TypeScript
- Tailwind CSS
- Lucide React (icons)
- localStorage for persistence

## Architecture Flow

### 1. Application Entry Point

```
app/layout.tsx → app/page.tsx → components/FormBuilder.tsx
```

The app starts with a minimal layout that renders the main FormBuilder component.

### 2. Core State Management

The FormBuilder uses React's `useReducer` for centralized state management with the following structure:

```typescript
FormData {
  label: string              // Form title
  description: string        // Form description
  formData: Group[]         // Array of sections/groups
}

Group {
  key: string               // Unique identifier
  type: 'group'
  label: string             // Section title
  description: string       // Section description
  isRepeatable: boolean     // Can users add multiple instances?
  navigationAfter: string   // Navigation behavior
  fields: Field[]           // Questions in this section
}

Field {
  key: string               // Unique identifier
  type: FieldType          // text, number, radio, checkbox, etc.
  label: string            // Question text
  description: string      // Help text
  isRequired: boolean      // Validation flag
  options: FieldOption[]   // For select/radio/checkbox
  mediaUrl: string         // For image/video fields
  fileConfig: object       // For file upload fields
}
```

### 3. User Journey Flow

#### A. Form Creation Flow

```
1. User lands on page
   ↓
2. FormBuilder loads (with auto-restore from localStorage)
   ↓
3. User edits form header (title/description)
   ↓
4. User adds sections (groups)
   ↓
5. User adds questions (fields) to sections
   ↓
6. User configures each question:
   - Type (text, radio, checkbox, etc.)
   - Label and description
   - Required flag
   - Options (for choice fields)
   - Media attachments
   ↓
7. Auto-save to localStorage on every change
```

#### B. Form Actions Flow

```
┌─────────────────────────────────────────┐
│         FormBuilder Main View           │
├─────────────────────────────────────────┤
│                                         │
│  [Preview] [Responses] [Send]          │ ← Top toolbar
│                                         │
│  ┌─────────────────────────────────┐   │
│  │   FormHeader                    │   │ ← Form title/description
│  └─────────────────────────────────┘   │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │   SectionCard (Group 1)         │   │
│  │   ├─ QuestionCard (Field 1)     │   │ ← Sections with questions
│  │   ├─ QuestionCard (Field 2)     │   │
│  │   └─ [Add Question]             │   │
│  └─────────────────────────────────┘   │
│                                         │
│  [+ Add Section]                        │
│                                         │
└─────────────────────────────────────────┘
         │
         │ Floating Toolbar (bottom-right)
         ↓
    [+Question] [+Section] [Import] [Image] [Video] [Title]
```

### 4. Component Hierarchy

```
FormBuilder (Main Container)
├── FormHeader
│   └── Editable title and description
│
├── SectionCard (for each group)
│   ├── Section header (editable)
│   ├── Section settings (repeatable, navigation)
│   └── QuestionCard (for each field)
│       ├── Field type selector
│       ├── Label/description editors
│       ├── Type-specific options
│       └── Actions (duplicate, delete)
│
├── FloatingToolbar
│   └── Quick actions for adding elements
│
└── Modals
    ├── FormPreview (live form preview)
    ├── JsonPreview (export JSON)
    ├── ImportJson (import existing form)
    ├── ResponsesViewer (view submissions)
    ├── LinkModal (for rich text links)
    └── ErrorModal (validation errors)
```

### 5. Data Flow Patterns

#### State Updates (Reducer Actions)

```
User Action → dispatch(action) → formReducer → New State → Re-render → Auto-save
```

Available actions:
- `UPDATE_FORM_INFO` - Update form title/description
- `ADD_GROUP` - Add new section
- `UPDATE_GROUP` - Modify section properties
- `DELETE_GROUP` - Remove section
- `ADD_QUESTION` - Add field to section
- `UPDATE_QUESTION` - Modify field properties
- `DUPLICATE_QUESTION` - Clone existing field
- `DELETE_QUESTION` - Remove field
- `IMPORT_FORM` - Replace entire form

#### Persistence Flow

```
Component Mount
    ↓
loadFormFromStorage() → Restore saved form
    ↓
User makes changes
    ↓
useEffect detects formData change
    ↓
saveFormToStorage() → Save to localStorage
```

### 6. Feature Flows

#### Preview Flow

```
User clicks "Preview"
    ↓
FormPreview modal opens
    ↓
Renders form in read-only mode
    ↓
User can fill out form
    ↓
On submit: validates required fields
    ↓
Saves response to localStorage
    ↓
Shows success modal
```

#### Export Flow

```
User clicks "Send"
    ↓
JsonPreview modal opens
    ↓
Displays formatted JSON
    ↓
User can:
  - Copy to clipboard
  - Download as .json file
```

#### Import Flow

```
User clicks Import (FloatingToolbar)
    ↓
ImportJson modal opens
    ↓
User pastes JSON
    ↓
Validates JSON structure
    ↓
dispatch(IMPORT_FORM) → Replaces current form
    ↓
Auto-saves to localStorage
```

#### Response Management Flow

```
User clicks "Responses"
    ↓
ResponsesViewer modal opens
    ↓
Loads responses from localStorage
    ↓
Displays list of submissions
    ↓
User can:
  - View individual responses
  - Delete responses
  - Export all as JSON
  - Export all as CSV
  - Clear all responses
```

### 7. Field Types Supported

| Type | Description | Options |
|------|-------------|---------|
| text | Single-line text input | - |
| textarea | Multi-line text input | - |
| number | Numeric input | - |
| radio | Single choice | Requires options |
| checkbox | Multiple choice | Requires options, "Other" option |
| select | Dropdown selection | Requires options |
| date | Date picker | - |
| time | Time picker | - |
| file | File upload | File types, max size, max files |
| scale | Rating scale | - |
| title | Section header | No input, display only |
| image | Image display | URL or upload |
| video | Video embed | URL (YouTube) or upload |

### 8. Storage Structure

#### Form Storage
```javascript
localStorage['saransa_form_builder_data'] = {
  label: "Form Title",
  description: "Form Description",
  formData: [/* groups */]
}
```

#### Response Storage
```javascript
localStorage['saransa_form_responses'] = [
  {
    id: "unique-id",
    formTitle: "Form Title",
    submittedAt: "2026-02-23T10:30:00",
    responses: {
      "field-key": "value",
      // ...
    }
  }
]
```

### 9. Key Features

1. **Auto-save**: Every change is automatically saved to localStorage
2. **Drag-free editing**: Click-to-edit interface for all fields
3. **Live preview**: See exactly how the form will look to users
4. **JSON import/export**: Share forms or backup configurations
5. **Response tracking**: Store and manage form submissions
6. **Rich media**: Embed images and videos in forms
7. **Repeatable sections**: Allow users to add multiple instances of a section
8. **Conditional navigation**: Control form flow between sections
9. **File uploads**: Support for file attachments with type/size restrictions
10. **Export responses**: Download submissions as JSON or CSV

### 10. Development Workflow

```
npm run dev     → Start development server (localhost:3000)
npm run build   → Create production build
npm run start   → Run production server
npm run lint    → Check code quality
```

### 11. File Structure

```
form-builder/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── FormBuilder.tsx    # Main form builder
│   ├── SectionCard.tsx    # Section/group component
│   ├── QuestionCard.tsx   # Individual field component
│   ├── FormHeader.tsx     # Form title/description
│   ├── FormPreview.tsx    # Live preview modal
│   ├── JsonPreview.tsx    # JSON export modal
│   ├── ResponsesViewer.tsx # Response management
│   ├── FloatingToolbar.tsx # Quick action toolbar
│   └── [other modals]
├── types/                 # TypeScript definitions
│   └── form.ts           # Form data types
├── utils/                # Utility functions
│   └── storage.ts        # localStorage helpers
└── public/               # Static assets
```

## Summary

The Saransa Form Builder provides a complete form creation and management solution with a focus on flexibility and ease of use. The architecture uses React's reducer pattern for predictable state management, localStorage for persistence, and a modular component structure for maintainability. The flow is designed to be intuitive, with auto-save functionality ensuring no work is lost and multiple export options for sharing and integration.
