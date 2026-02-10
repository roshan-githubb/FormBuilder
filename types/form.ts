export type FieldType = 'text' | 'number' | 'radio' | 'checkbox' | 'textarea' | 'select' | 'file' | 'date' | 'time' | 'scale' | 'title' | 'image' | 'video';

export interface FieldOption {
  label: string;
  value: string;
}

export interface Field {
  key: string;
  type: FieldType;
  label: string;
  description?: string; 
  mediaUrl?: string;
  inlineImage?: string; 
  isRequired: boolean;
  options?: FieldOption[];
  hasOtherOption?: boolean; 
  fileConfig?: {
    allowSpecificTypes: boolean;
    allowedTypes?: string[]; 
    maxFiles: number;
    maxFileSize: number; 
  };
}

export interface Group {
  key: string;
  type: 'group';
  label: string;
  description?: string;
  isRepeatable: boolean;
  fields: Field[];
  navigationAfter?: 'next' | 'submit' | string;
}

export interface FormData {
  label: string;
  description?: string;
  formData: Group[];
}


export interface FileUploadValue {
  fileName: string;
  fileUrl: string;
  fileSize: number; 
  mimeType: string;
}

export interface FieldResponse {
  key: string;
  type: FieldType;
  label: string;
  value: string | string[] | FileUploadValue[] | null;
  isRequired: boolean;
}

export interface GroupResponse {
  key: string;
  type: 'group';
  label: string;
  value: Record<string, FieldResponse> | {};
  isRepeatable: boolean;
}

export interface FormResponse {
  label: string;
  formData: GroupResponse[];
}
