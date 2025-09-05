export default function TemplatesPage() {
  const content = document.getElementById('main-content');
  content.innerHTML = '';

  const scrollContainer = document.createElement('div');
  scrollContainer.className = 'page-scroll-container';
  
  const container = document.createElement('div');
  container.className = 'templates-container fade-in';
  container.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
  
  container.innerHTML = `
    <div class="templates-header">
      <h2>Email Templates</h2>
      <button class="btn-primary" id="new-template">
        <svg viewBox="0 0 24 24">
          <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
        </svg>
        New Template
      </button>
    </div>
    
    <div class="templates-grid" id="templates-grid">
      <!-- Templates will be loaded here -->
    </div>
    
    <div class="empty-state" id="empty-templates" style="display: none;">
      <svg viewBox="0 0 24 24">
        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14z"/>
      </svg>
      <h3>No templates yet</h3>
      <p>Create your first template to get started</p>
      <button class="btn-primary" id="create-first-template">Create Template</button>
    </div>
  `;
  
  scrollContainer.appendChild(container);
  content.appendChild(scrollContainer);

  const templatesGrid = container.querySelector('#templates-grid');
  const emptyState = container.querySelector('#empty-templates');

  // Function to show notifications
  function showNotification(message, isError = false) {
    const existingNotif = document.querySelector('.global-notification');
    if (existingNotif) existingNotif.remove();
    
    const notification = document.createElement('div');
    notification.className = `global-notification ${isError ? 'error' : 'success'}`;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 5000);
  }

  // Load templates from server
  function loadTemplates() {
    fetch('http://localhost:5000/api/templates')
      .then(res => {
        if (!res.ok) throw new Error('Server error');
        return res.json();
      })
      .then(templates => {
        if (templates.length === 0) {
          emptyState.style.display = 'flex';
          templatesGrid.innerHTML = '';
          return;
        }
        
        emptyState.style.display = 'none';
        templatesGrid.innerHTML = '';
        
        templates.forEach(template => {
          const templateCard = document.createElement('div');
          templateCard.className = 'template-card';
          templateCard.dataset.id = template.id;
          
          // Clean template body preview from HTML tags while preserving line breaks
          let cleanBody = template.body || 'No content';
          cleanBody = cleanBody
            .replace(/<br\s*\/?>/gi, '\n') // Convert <br> to new lines
            .replace(/<\/p>/gi, '\n')      // Convert paragraph ends to new lines
            .replace(/<[^>]*>/g, '')        // Remove all other HTML tags
            .replace(/&nbsp;/g, ' ')        // Convert non-breaking spaces
            .trim();
            
          templateCard.innerHTML = `
            <div class="template-card-header">
              <div class="template-icon">
                <svg viewBox="0 0 24 24">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14z"/>
                </svg>
              </div>
              <h3 class="template-title">${template.name || 'Unnamed Template'}</h3>
            </div>
            <div class="template-card-body">
              <div class="template-subject">${template.subject || 'No subject'}</div>
              <div class="template-preview">
                ${cleanBody.substring(0, 150) + (cleanBody.length > 150 ? '...' : '')}
              </div>
            </div>
            <div class="template-card-footer">
              <button class="btn-action edit-template" data-id="${template.id}">Edit</button>
              <button class="btn-action delete-template" data-id="${template.id}">Delete</button>
            </div>
          `;
          templatesGrid.appendChild(templateCard);
        });
      })
      .catch(err => {
        console.error('Error loading templates:', err);
        showNotification('Failed to load templates', true);
        emptyState.style.display = 'flex';
        templatesGrid.innerHTML = '';
      });
  }

  // Handle template actions
  templatesGrid.addEventListener('click', (e) => {
    const templateCard = e.target.closest('.template-card');
    const editBtn = e.target.closest('.edit-template');
    const deleteBtn = e.target.closest('.delete-template');
    
    if (templateCard && !editBtn && !deleteBtn) {
      const templateId = templateCard.dataset.id;
      fetch(`http://localhost:5000/api/templates`)
        .then(res => res.json())
        .then(templates => {
          const template = templates.find(t => t.id === templateId);
          if (template) previewTemplate(template);
        });
    }
    else if (editBtn) {
      const templateId = editBtn.dataset.id;
      editTemplate(templateId);
    }
    else if (deleteBtn) {
      const templateId = deleteBtn.dataset.id;
      deleteTemplate(templateId);
    }
  });

    // Helper function to close all modals
    function closeAllModals() {
      document.querySelectorAll('.template-preview-modal, .template-editor-modal').forEach(modal => {
        modal.remove();
      });
    }

  function previewTemplate(template) {
    closeAllModals();  // Clean up any existing modals

    const previewModal = document.createElement('div');
    previewModal.className = 'template-preview-modal';
    previewModal.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
    previewModal.innerHTML = `
      <div class="modal-content">
        <div class="modal-header">
          <h3>${template.name || 'Template Preview'}</h3>
          <button class="close-modal">&times;</button>
        </div>
        <div class="modal-body">
          <div class="email-header">
            <div><strong>To:</strong> ${template.to || 'Not specified'}</div>
            ${template.cc ? `<div><strong>CC:</strong> ${template.cc}</div>` : ''}
            ${template.bcc ? `<div><strong>BCC:</strong> ${template.bcc}</div>` : ''}
            <div><strong>Subject:</strong> ${template.subject || 'No subject'}</div>
          </div>
          <div class="email-content">
            ${template.body || '<em>No content</em>'}
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(previewModal);
    
    // Add close functionality
    previewModal.querySelector('.close-modal').addEventListener('click', () => {
      previewModal.remove();
    });

    // Close when clicking outside modal
    previewModal.addEventListener('click', (e) => {
      if (e.target === previewModal) {
        previewModal.remove();
      }
    });
  }

  // Edit template - open template editor
  function editTemplate(templateId) {
    fetch(`http://localhost:5000/api/templates`)
      .then(res => res.json())
      .then(templates => {
        const template = templates.find(t => t.id === templateId);
        if (template) {
          openTemplateEditor(template);
        }
      });
  }

  // Create custom confirmation modal
  function showConfirmation(message, callback) {
    const confirmModal = document.createElement('div');
    confirmModal.className = 'template-preview-modal';
    confirmModal.innerHTML = `
      <div class="modal-content" style="max-width: 400px;">
        <div class="modal-header">
          <h3>Confirm</h3>
          <button class="close-modal">&times;</button>
        </div>
        <div class="modal-body">
          <p>${message}</p>
        </div>
        <div class="modal-footer">
          <button class="btn-outline" id="cancel-confirm">Cancel</button>
          <button class="btn-primary" id="confirm-action">Confirm</button>
        </div>
      </div>
    `;
    
    document.body.appendChild(confirmModal);
    
    // Add event listeners
    confirmModal.querySelector('.close-modal').addEventListener('click', () => {
      confirmModal.remove();
    });
    
    confirmModal.querySelector('#cancel-confirm').addEventListener('click', () => {
      confirmModal.remove();
    });
    
    confirmModal.querySelector('#confirm-action').addEventListener('click', () => {
      confirmModal.remove();
      callback();
    });
  }

  // Delete template
  function deleteTemplate(templateId) {
    showConfirmation('Are you sure you want to delete this template?', () => {
      fetch(`http://localhost:5000/api/templates/${templateId}`, {
        method: 'DELETE'
      })
      .then(res => res.json())
      .then(data => {
        if (data.status === 'deleted') {
          showNotification('Template deleted successfully!');
          loadTemplates();
        } else {
          showNotification('Failed to delete template', true);
        }
      })
      .catch(err => {
        console.error('Error deleting template:', err);
        showNotification('Error deleting template', true);
      });
    });
  }

  // Open template editor modal
  function openTemplateEditor(template = null) {
    closeAllModals();  // Clean up any existing modals

    const editor = document.createElement('div');
    editor.className = 'template-editor-modal';
    editor.innerHTML = `
      <div class="modal-content">
        <div class="modal-header">
          <h3>${template ? 'Edit Template' : 'New Template'}</h3>
          <button class="close-modal">&times;</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label>Template Name</label>
            <input type="text" id="template-name" value="${template?.name || ''}" placeholder="Enter template name">
          </div>
          
          <div class="form-group">
            <label>Recipients (optional)</label>
            <div class="recipient-grid">
              <div class="form-group">
                <label>To</label>
                <input type="text" id="template-to" value="${template?.to || ''}" placeholder="recipient@example.com">
              </div>
              <div class="form-group">
                <label>CC</label>
                <input type="text" id="template-cc" value="${template?.cc || ''}" placeholder="cc@example.com">
              </div>
              <div class="form-group">
                <label>BCC</label>
                <input type="text" id="template-bcc" value="${template?.bcc || ''}" placeholder="bcc@example.com">
              </div>
            </div>
          </div>
          
          <div class="form-group">
            <label>Subject</label>
            <input type="text" id="template-subject" value="${template?.subject || ''}" placeholder="Email subject">
          </div>
          
          <div class="form-group">
            <label>Body</label>
            <textarea id="template-body" placeholder="Write your email content here..." rows="12">${template?.body || ''}</textarea>
            <div class="hint">Use [Name] for personalization</div>
          </div>
        </div>
        <div class="modal-footer">
          <div class="form-actions">
            <button class="btn-outline" id="cancel-template">Cancel</button>
            <button class="btn-primary" id="save-template">Save Template</button>
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(editor);
    
    // Add event listeners
    editor.querySelector('.close-modal').addEventListener('click', () => {
      editor.remove();
    });
    
    editor.querySelector('#cancel-template').addEventListener('click', () => {
      editor.remove();
    });

    // Close when clicking outside modal
    editor.addEventListener('click', (e) => {
      if (e.target === editor) {
        editor.remove();
      }
    });
    
    editor.querySelector('#save-template').addEventListener('click', () => {
      saveTemplate({
        id: template?.id,
        name: editor.querySelector('#template-name').value,
        to: editor.querySelector('#template-to').value,
        cc: editor.querySelector('#template-cc').value,
        bcc: editor.querySelector('#template-bcc').value,
        subject: editor.querySelector('#template-subject').value,
        body: editor.querySelector('#template-body').value
      });
      editor.remove();
    });
  }

  // Save template to server
  function saveTemplate(templateData) {
    fetch('http://localhost:5000/api/save-template', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(templateData)
    })
    .then(res => res.json())
    .then(data => {
      if (data.status === 'saved') {
        showNotification('Template saved successfully!');
        loadTemplates();
      } else {
        showNotification('Failed to save template', true);
      }
    })
    .catch(err => {
      console.error('Error saving template:', err);
      showNotification('Error saving template', true);
    });
  }

  // New Template button
  container.querySelector('#new-template').addEventListener('click', () => {
    openTemplateEditor();
  });

  // Create First Template button
  emptyState.querySelector('#create-first-template')?.addEventListener('click', () => {
    openTemplateEditor();
  });

  // Initial load
  loadTemplates();
}