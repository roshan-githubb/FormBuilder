const formPreview = document.getElementById('form-preview');
const jsonOutput = document.getElementById('json-output');
const formFields = [];
const fieldTypeSelect = document.getElementById('field-type');
const optionsContainer = document.getElementById('options-container');
const commonCOntainer = document.getElementById('common-container');
const groupContainer = document.getElementById('group-container');
const acceptsContainer = document.getElementById('accepts-container');
const submitButton = document.getElementById('submit-btn');
const submitContainer = document.getElementById('submit-container');
const clearButton = document.getElementById('clear-btn');
const requiredCheckbox = document.getElementById('is-required');
let editingIndex = -1;
let generatedKeys = [];

resetForm()

fieldTypeSelect.addEventListener('change', (event) => {
    const fieldType = event.target.value;
    if (fieldType === 'select' || fieldType === 'radio' || fieldType === 'checkbox') {
        optionsContainer.style.display = 'block';
        optionsContainer.querySelector('input').placeholder = fieldType === 'select' ? 'Option 1, Option 2' : 'Option 1, Option 2';
    } else {
        optionsContainer.style.display = 'none';
    }

    if (fieldType === 'file') {
        acceptsContainer.style.display = 'block';
        acceptsContainer.querySelector('input').placeholder = 'e.g., .doc, .pdf';
    } else {
        acceptsContainer.style.display = 'none';
    }

    if (fieldType === 'group'){
        groupContainer.style.display = 'block'
        groupContainer.querySelector('input').placeholder = "Enter name for Group";

        commonCOntainer.style.display = "none";

        
    }
    else{
        groupContainer.style.display = "none";
        commonCOntainer.style.display = "block";
    }
});


document.getElementById('field-label').addEventListener('change', (event) => {
    generateUniqueKey()
})


function addFieldGroup() {
    // Get the container where the new field group will be added
    const container = document.getElementById('submit-group-container');
    
    // Create a new div element to hold the field group
    const fieldGroup = document.createElement('div');
    fieldGroup.classList.add('field-group'); // Optional: Add a class for styling
  
    // Set the inner HTML of the new div
    fieldGroup.innerHTML = `
        <hr>
        <br />
      <label for="field-type">Field Type:</label>
      <select id="field-type">
        <option value="text">Text</option>
        <option value="number">Number</option>
        <option value="textarea">Textarea</option>
        <option value="select">Select</option>
        <option value="radio">Radio</option>
        <option value="checkbox">Checkbox</option>
        <option value="file">File</option>
        <option value="dateTime">Date/Time</option>
        <option value="group">Group</option>
      </select>
  
      <div id="common-container">
        <label for="field-label">Label:</label>
        <input type="text" id="field-label">
        
        <label for="field-key">Key:</label> 
        <input type="text" id="field-key">
        
        <label for="is-required">Required:</label>
        <input type="checkbox" id="is-required">
      </div>

      <hr>
    `;
  
    // Append the new field group to the container
    container.appendChild(fieldGroup);
  }

  function readFieldValues() {
    const fieldGroups = document.querySelectorAll('.field-group');
    fieldGroups.forEach((group, index) => {
      const fieldType = group.querySelector('.field-type').value;
      const fieldLabel = group.querySelector('.field-label').value;

      console.log(`Field Group ${index + 1}:`);
      console.log(`- Field Type: ${fieldType}`);
      console.log(`- Field Label: ${fieldLabel}`);
    });
}
function addField() {
    const type = fieldTypeSelect.value;
    const label = document.getElementById('field-label').value;
    const key = document.getElementById('field-key').value;
    const options = document.getElementById('field-options').value.split(',').map(option => option.trim()).filter(option => option);
    const accepts = document.getElementById('accepts-options').value.split(',').map(ext => ext.trim()).filter(ext => ext);
    const isRequired = requiredCheckbox.checked;

    if (label.trim() === '') {
        alert('Please enter a label.');
        return;
    }

    const fieldData = { type: type, label: label, key: key, isRequired: isRequired };

    if (options.length > 0 && (type === 'select' || type === 'radio' || type === 'checkbox')) {
        fieldData.options = options.map(option => ({
            label: option,
            value: option.toLowerCase().replace(/\s+/g, '_')
        }));
    }
    if (accepts.length > 0 && type === 'file') {
        fieldData.accepts = accepts;
    }

    if (editingIndex === -1) {
        formFields.push(fieldData);
    } else {
        formFields[editingIndex] = fieldData;
        editingIndex = -1;
        submitButton.textContent = 'Add Field';
    }

    updatePreview();
    updateJSON();
    resetForm();
}

function updatePreview() {
    formPreview.innerHTML = formFields.map((field, index) => {
        let fieldHtml;
        switch (field.type) {
            case 'select':
                fieldHtml = `<select>${field.options.map(option => `<option value="${option.value}">${option.label}</option>`).join('')}</select>`;
                break;
            case 'radio':
                fieldHtml = field.options.map(option => `<label><input type="radio" name="${field.label}" value="${option.value}">${option.label}</label>`).join('');
                break;
            case 'checkbox':
                fieldHtml = field.options.map(option => `<label><input type="checkbox" name="${field.label}" value="${option.value}">${option.label}</label>`).join('');
                break;
            case 'file':
                fieldHtml = `<input type="file"${field.accepts ? ` accept="${field.accepts.join(',')}"` : ''}>`;
                break;
            case 'textarea':
                fieldHtml = `<textarea></textarea>`;
                break;
            case 'dateTime':
                fieldHtml = `<input type="datetime-local">`;
                break;
            case 'number':
                fieldHtml = `<input type="number">`;
                break;
            default:
                fieldHtml = `<input type="${field.type}">`;
        }

        return `<div class="field-container">
            <div><label class="${field.isRequired ? 'required-label' : ''}">${field.label}</label>${fieldHtml}</div>
            <div class="field-actions">
                <button onclick="editField(${index})">Edit</button>
                <button onclick="removeField(${index})">Remove</button>
            </div>
        </div>`;
    }).join('');
}

function updateJSON() {
    const json = JSON.stringify({
        label: document.getElementById("form-name").value,
        formData: formFields
    }, null, 2);
    jsonOutput.value = json;
}

function resetForm() {
    document.getElementById('field-label').value = '';
    document.getElementById('field-options').value = '';
    document.getElementById('accepts-container').value = '';
    requiredCheckbox.checked = false;
    fieldTypeSelect.value = 'text';
    optionsContainer.style.display = 'none';
    acceptsContainer.style.display = 'none';
    groupContainer.style.display = "none";
}

function editField(index) {
    const field = formFields[index];
    fieldTypeSelect.value = field.type;
    document.getElementById('field-label').value = field.label;
    document.getElementById('field-options').value = field.options ? field.options.map(opt => opt.label).join(', ') : '';
    document.getElementById('accepts-container').value = field.accepts ? field.accepts.join(', ') : '';
    requiredCheckbox.checked = field.isRequired;
    editingIndex = index;
    submitButton.textContent = 'Update Field';
    optionsContainer.style.display = field.type === 'select' || field.type === 'radio' || field.type === 'checkbox' ? 'block' : 'none';
    acceptsContainer.style.display = field.type === 'file' ? 'block' : 'none';
}

function removeField(index) {
    formFields.splice(index, 1);
    updatePreview();
    updateJSON();
}

function copyJSON() {
    jsonOutput.select();
    document.execCommand('copy');
    alert('JSON form code copied to clipboard!');
}

function toggleImport() {
    const importJsonDiv = document.getElementById('import-json');
    importJsonDiv.style.display = importJsonDiv.style.display === 'block' ? 'none' : 'block';
}

function importJSON() {
    try {
        const jsonCode = document.getElementById('import-code').value;
        const parsedData = JSON.parse(jsonCode);
        if (parsedData.formData) {
            formFields.length = 0;
            formFields.push(...parsedData.formData);
            updatePreview();
            updateJSON();
        } else {
            alert('Invalid JSON structure.');
        }
    } catch (e) {
        alert('Invalid JSON code.');
    }
}

function clearForm() {
    formFields.length = 0;
    updatePreview();
    updateJSON();
    resetForm();
}

function generateUniqueKey() {
    // Get the value from the input field
    const fieldValue = document.getElementById('field-label').value;
  
    // Create a key by using the input value and a timestamp or random value
    let uniqueKey = fieldValue.trim().replace(/\s+/g, '-').toLowerCase() + '-' + Date.now();
  
    // Ensure that the key is unique
    while (generatedKeys.includes(uniqueKey)) {
      uniqueKey = fieldValue.trim().replace(/\s+/g, '-').toLowerCase() + '-' + Date.now();
    }
  
    // Add the unique key to the generated keys list
    generatedKeys.push(uniqueKey);

    // Populate the 'field-key' input with the unique key
    document.getElementById('field-key').value = uniqueKey;
    populateSelectField();
  
    // Return or use the generated unique key
    console.log('Generated Unique Key:', uniqueKey);
    return uniqueKey;
  }

function populateSelectField() {
    const selectElement = document.getElementById('depends-on');

    // Clear existing options
    selectElement.innerHTML = '';

    // Create and append a default option
    const defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.textContent = 'Select a key';
    selectElement.appendChild(defaultOption);

    // Add each generated key as an option
    generatedKeys.forEach(key => {
        const option = document.createElement('option');
        option.value = key;
        option.textContent = key;
        selectElement.appendChild(option);
    });
}