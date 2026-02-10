const FORM_BUILDER_KEY = 'saransa_form_builder_data';
const FORM_RESPONSES_KEY = 'saransa_form_responses';

export interface FormResponse {
  id: string;
  formTitle: string;
  submittedAt: string;
  responses: Record<string, any>;
}

export const saveFormToStorage = (formData: any) => {
  try {
    localStorage.setItem(FORM_BUILDER_KEY, JSON.stringify(formData));
    return true;
  } catch (error) {
    console.error('Error saving form to localStorage:', error);
    return false;
  }
};

export const loadFormFromStorage = () => {
  try {
    const data = localStorage.getItem(FORM_BUILDER_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error loading form from localStorage:', error);
    return null;
  }
};

export const clearFormFromStorage = () => {
  try {
    localStorage.removeItem(FORM_BUILDER_KEY);
    return true;
  } catch (error) {
    console.error('Error clearing form from localStorage:', error);
    return false;
  }
};

export const saveResponseToStorage = (response: FormResponse) => {
  try {
    const existingResponses = loadResponsesFromStorage();
    const updatedResponses = [...existingResponses, response];
    localStorage.setItem(FORM_RESPONSES_KEY, JSON.stringify(updatedResponses));
    return true;
  } catch (error) {
    console.error('Error saving response to localStorage:', error);
    return false;
  }
};

export const loadResponsesFromStorage = (): FormResponse[] => {
  try {
    const data = localStorage.getItem(FORM_RESPONSES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading responses from localStorage:', error);
    return [];
  }
};

export const clearResponsesFromStorage = () => {
  try {
    localStorage.removeItem(FORM_RESPONSES_KEY);
    return true;
  } catch (error) {
    console.error('Error clearing responses from localStorage:', error);
    return false;
  }
};

export const deleteResponseById = (id: string) => {
  try {
    const responses = loadResponsesFromStorage();
    const updatedResponses = responses.filter(r => r.id !== id);
    localStorage.setItem(FORM_RESPONSES_KEY, JSON.stringify(updatedResponses));
    return true;
  } catch (error) {
    console.error('Error deleting response from localStorage:', error);
    return false;
  }
};

export const getResponseById = (id: string): FormResponse | null => {
  try {
    const responses = loadResponsesFromStorage();
    return responses.find(r => r.id === id) || null;
  } catch (error) {
    console.error('Error getting response from localStorage:', error);
    return null;
  }
};

export const exportResponsesToJson = () => {
  const responses = loadResponsesFromStorage();
  return JSON.stringify(responses, null, 2);
};


export const exportResponsesToCsv = () => {
  const responses = loadResponsesFromStorage();
  if (responses.length === 0) return '';

  const allKeys = new Set<string>();
  responses.forEach(response => {
    Object.keys(response.responses).forEach(key => allKeys.add(key));
  });

  const headers = ['ID', 'Form Title', 'Submitted At', ...Array.from(allKeys)];
  const rows = responses.map(response => {
    const row = [
      response.id,
      response.formTitle,
      response.submittedAt,
      ...Array.from(allKeys).map(key => {
        const value = response.responses[key];
        if (Array.isArray(value)) return value.join('; ');
        if (typeof value === 'object') return JSON.stringify(value);
        return value || '';
      })
    ];
    return row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(',');
  });

  return [headers.join(','), ...rows].join('\n');
};
