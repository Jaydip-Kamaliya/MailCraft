export default function TemplatesPage() {
  const content = document.getElementById('main-content');
  content.innerHTML = '';

  const scrollContainer = document.createElement('div');
  scrollContainer.className = 'page-scroll-container';
  
  const container = document.createElement('div');
  container.className = 'templates-container fade-in';
  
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
          templateCard.innerHTML = `
            <div class="template-preview">
              <div class="preview-header">
                <div class="preview-sender">Template</div>
                <div class="preview-subject">${template.subject || 'No subject'}</div>
              </div>
              <div class="preview-body">
                ${template.body ? template.body.substring(0, 100) + (template.body.length > 100 ? '...' : '') : 'No content'}
              </div>
            </div>
            <div class="template-name">${template.name || 'Unnamed Template'}</div>
            <div class="template-actions">
            <button class="btn-outline preview-template" title="Preview" data-id="${template.id}">
              <svg viewBox="0 0 24 24"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>
              Preview
            </button>
              <div class="secondary-actions">
                <button class="btn-icon edit-template" title="Edit" data-id="${template.id}">
                  <svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>
                </button>
                <button class="btn-icon delete-template" title="Delete" data-id="${template.id}">
                  <svg viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
                </button>
              </div>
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
    if (e.target.closest('.preview-template')) {
      const templateId = e.target.closest('.preview-template').dataset.id;
      fetch(`http://localhost:5000/api/templates`)
        .then(res => res.json())
        .then(templates => {
          const template = templates.find(t => t.id === templateId);
          if (template) previewTemplate(template);
        });
    }
    else if (e.target.closest('.edit-template')) {
      const templateId = e.target.closest('.edit-template').dataset.id;
      editTemplate(templateId);
    }
    else if (e.target.closest('.delete-template')) {
      const templateId = e.target.closest('.delete-template').dataset.id;
      deleteTemplate(templateId);
    }
  });

  function previewTemplate(template) {
    const previewModal = document.createElement('div');
    previewModal.className = 'draft-preview-modal';
    previewModal.innerHTML = `
      <div class="modal-content">
        <div class="modal-header">
          <h3>Template Preview: ${template.name || 'Unnamed Template'}</h3>
          <button class="close-modal">&times;</button>
        </div>
        <div class="modal-body">
          <div class="draft-body">
            <p><strong>To:</strong> ${template.to || 'Not specified'}</p>
            ${template.cc ? `<p><strong>CC:</strong> ${template.cc}</p>` : ''}
            ${template.bcc ? `<p><strong>BCC:</strong> ${template.bcc}</p>` : ''}
            <p><strong>Subject:</strong> ${template.subject || 'No subject'}</p>
            <hr>
            <div>${template.body || 'No content'}</div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn-primary use-template" data-id="${template.id}">Use Template</button>
          <button class="btn-outline close-preview">Close</button>
        </div>
      </div>
    `;
    
    document.body.appendChild(previewModal);
    
    // Event listeners
    previewModal.querySelector('.close-modal').addEventListener('click', () => previewModal.remove());
    previewModal.querySelector('.close-preview').addEventListener('click', () => previewModal.remove());
    previewModal.querySelector('.use-template').addEventListener('click', () => {
      localStorage.setItem('emailTemplate', JSON.stringify(template));
      window.dispatchEvent(new CustomEvent('changePage', {detail: {page: 'send'}}));
      previewModal.remove();
    });
  }

  // Use template - open email form with template content
  function useTemplate(templateId) {
    fetch(`http://localhost:5000/api/templates`)
      .then(res => res.json())
      .then(templates => {
        const template = templates.find(t => t.id === templateId);
        if (template) {
          // Save template to localStorage to prefill email form
          localStorage.setItem('emailTemplate', JSON.stringify(template));
          
          // Navigate to send email page
          window.dispatchEvent(new CustomEvent('changePage', {
            detail: {
              page: 'send',
              params: '?use-template'
            }
          }));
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

  // Delete template
  function deleteTemplate(templateId) {
    if (confirm('Are you sure you want to delete this template?')) {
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
    }
  }

  // Open template editor modal
  function openTemplateEditor(template = null) {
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