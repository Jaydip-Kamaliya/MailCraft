import PreviewModal from './PreviewModal.js';
import ScheduleModal from './ScheduleModal.js';

export default function SendEmailForm(query = '') {
  console.log('[SEND FORM] Initializing with query:', query);

  // Use the passed query instead of window.location.search
  const urlParams = new URLSearchParams(query);
  const useTemplate = urlParams.has('use-template');
  
  const container = document.createElement('div');
  container.className = 'send-email-form';
  container.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

  const isNewDraft = urlParams.has('new-draft');
  const isEditDraft = urlParams.has('edit-draft');
  
  console.log('[SEND FORM] isNewDraft:', isNewDraft);

  const showSetCredsButton = document.createElement('button');
  showSetCredsButton.className = 'btn-primary';
  showSetCredsButton.textContent = 'Set Email Credentials';
  showSetCredsButton.style.marginBottom = '20px';

  let emailInput, passInput;

  function showNotification(message, isError = false) {
    // Remove existing notifications
    const existingNotif = document.querySelector('.global-notification');
    if (existingNotif) existingNotif.remove();
    
    const notification = document.createElement('div');
    notification.className = `global-notification ${isError ? 'error' : 'success'}`;
    notification.textContent = message;
    
    // Append to body instead of form
    document.body.appendChild(notification);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 5000);
  }
  
  container.innerHTML = `
    <div class="form-header">
      <h2>Send Email</h2>
      <div class="header-actions">
        <button class="btn-icon" id="preview-btn" title="Preview">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
            <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z"/>
            <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z"/>
          </svg>
        </button>
        <button class="btn-icon" id="templates-btn" title="Templates">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
            <path d="M14.5 3a.5.5 0 0 1 .5.5v9a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5h13zm-13-1A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 14.5 2h-13z"/>
            <path d="M3 5.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5zM3 8a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9A.5.5 0 0 1 3 8zm0 2.5a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5z"/>
          </svg>
        </button>
        <button class="btn-icon" id="drafts-btn" title="Drafts">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
          </svg>
        </button>
      </div>
    </div>
    
    <form id="email-form">
      <div class="form-group">
        <label for="sender-email">Your Email</label>
        <input type="email" id="sender-email" required />
      </div>
      
      <div class="form-group">
        <label for="app-password">App Password</label>
        <div class="password-container">
          <input type="password" id="app-password" required />
          <button type="button" id="toggle-password" class="btn-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
              <path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7.028 7.028 0 0 0-2.79.588l.77.771A5.944 5.944 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.134 13.134 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755-.165.165-.337.328-.517.486l.708.709z"/>
              <path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829l.822.822zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829z"/>
              <path d="M3.35 5.47c-.18.16-.353.322-.518.487A13.134 13.134 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7.029 7.029 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12-.708.708z"/>
            </svg>
          </button>
        </div>
      </div>
      
      <div class="form-group">
        <label for="to">To</label>
        <input type="email" id="to" required />
      </div>
      
      <div class="cc-bcc-toggle">
        <button type="button" id="toggle-cc-bcc">
          <span>Add CC/BCC</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
            <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z"/>
          </svg>
        </button>
      </div>
      
      <div class="cc-bcc-fields">
        <div class="form-group">
          <label for="cc">CC (optional)</label>
          <input type="email" id="cc" />
        </div>
        
        <div class="form-group">
          <label for="bcc">BCC (optional)</label>
          <input type="email" id="bcc" />
        </div>
      </div>
      
      <div class="form-group">
        <label for="subject">Subject</label>
        <input type="text" id="subject" />
      </div>
      
      <div class="form-group">
        <label for="body">Message</label>
        <textarea id="body" rows="10"></textarea>
      </div>
      
      <div class="attachments-container">
        <div class="attachments-header">
          <span>Attachments</span>
          <button type="button" class="btn-text" id="add-attachment">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
              <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z"/>
            </svg>
            Add File
          </button>
        </div>
        <div id="attachments-list" class="attachments-list"></div>
      </div>
      
      <div class="form-actions">
        <button type="button" id="save-draft" class="btn-outline">Save Draft</button>
        <button type="submit" class="btn-primary">Send Email</button>
      </div>
    </form>
  `;

  // Add event listeners
  const ccBccToggle = container.querySelector('#toggle-cc-bcc');
  const ccBccFields = container.querySelector('.cc-bcc-fields');
  const togglePassword = container.querySelector('#toggle-password');
  const passwordInput = container.querySelector('#app-password');
  emailInput = container.querySelector('#sender-email');
  passInput = container.querySelector('#app-password');

  // Track if user filled both fields and no credentials exist
  let showCredButton = false;

  const addAttachmentBtn = container.querySelector('#add-attachment');
  const attachmentsList = container.querySelector('#attachments-list');
  const previewBtn = container.querySelector('#preview-btn');
  const templatesBtn = container.querySelector('#templates-btn');
  const draftsBtn = container.querySelector('#drafts-btn');

  // Toggle CC/BCC fields
  ccBccToggle.addEventListener('click', () => {
    ccBccFields.classList.toggle('visible');
    ccBccToggle.classList.toggle('active');
  });

  // Toggle password visibility
  togglePassword.addEventListener('click', () => {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    togglePassword.classList.toggle('visible');
  });

  // Add attachment
  addAttachmentBtn.addEventListener('click', () => {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.multiple = true;
    fileInput.style.display = 'none';
    document.body.appendChild(fileInput);
    
    fileInput.click();
    
    fileInput.addEventListener('change', () => {
      if (fileInput.files.length > 0) {
        for (let file of fileInput.files) {
          const attachmentItem = document.createElement('div');
          attachmentItem.className = 'attachment-item';
          attachmentItem.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
          attachmentItem.innerHTML = `
            <span>${file.name}</span>
            <button type="button" class="btn-icon remove-attachment">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
                <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z"/>
              </svg>
            </button>
          `;
          attachmentsList.appendChild(attachmentItem);
          
          // Add remove functionality
          attachmentItem.querySelector('.remove-attachment').addEventListener('click', () => {
            attachmentItem.remove();
          });
        }
      }
      document.body.removeChild(fileInput);
    });
  });

  // Preview button
  previewBtn.addEventListener('click', () => {
    // Gather form data (without password)
    const sender = container.querySelector('#sender-email').value;
    const to = container.querySelector('#to').value;
    const cc = container.querySelector('#cc').value;
    const bcc = container.querySelector('#bcc').value;
    const subject = container.querySelector('#subject').value;
    const body = container.querySelector('#body').value;
    
    // Collect file names
    const attachments = [];
    container.querySelectorAll('.attachment-item span').forEach(file => {
      attachments.push(file.textContent);
    });

    PreviewModal(
      { sender, to, cc, bcc, subject, body, attachments },
      () => {
        // Send callback
        container.querySelector('#email-form').dispatchEvent(new Event('submit'));
      },
      () => {
        // Schedule callback
        ScheduleModal((dateTime) => {
          // Handle scheduling
          const scheduleInput = document.createElement('input');
          scheduleInput.type = 'hidden';
          scheduleInput.name = 'schedule';
          scheduleInput.value = dateTime ? dateTime.toISOString() : 'now';
          container.querySelector('#email-form').appendChild(scheduleInput);
          container.querySelector('#email-form').dispatchEvent(new Event('submit'));
        });
      }
    );
  });

  // Clear form if it's a new draft
  if (isNewDraft) {
      container.querySelector('#sender-email').value = '';
      container.querySelector('#to').value = '';
      container.querySelector('#cc').value = '';
      container.querySelector('#bcc').value = '';
      container.querySelector('#subject').value = '';
      container.querySelector('#body').value = '';
      container.querySelector('#attachments-list').innerHTML = '';
  }

  // Handle edit draft
  if (isEditDraft) {
      try {
          const draft = JSON.parse(localStorage.getItem('currentDraft'));
          if (draft) {
              // Fill form fields
              container.querySelector('#sender-email').value = draft.sender || '';
              container.querySelector('#to').value = draft.to || '';
              container.querySelector('#cc').value = draft.cc || '';
              container.querySelector('#bcc').value = draft.bcc || '';
              container.querySelector('#subject').value = draft.subject || '';
              container.querySelector('#body').value = draft.body || '';
              
              // Clear attachments and re-add
              attachmentsList.innerHTML = '';
              if (draft.attachments && draft.attachments.length > 0) {
                  draft.attachments.forEach(file => {
                      const attachmentItem = document.createElement('div');
                      attachmentItem.className = 'attachment-item';
                      attachmentItem.innerHTML = `
                          <span>${file.name}</span>
                          <button type="button" class="btn-icon remove-attachment">
                              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
                                  <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z"/>
                              </svg>
                          </button>
                      `;
                      attachmentsList.appendChild(attachmentItem);
                      
                      // Add remove functionality
                      attachmentItem.querySelector('.remove-attachment').addEventListener('click', () => {
                          attachmentItem.remove();
                      });
                  });
              }
              // Clear draft from storage
              localStorage.removeItem('currentDraft');
          }
      } catch (e) {
          console.error('Error loading draft:', e);
          showNotification('Error loading draft. Please try again.', true);
      }
  }

  if (useTemplate) {
    const template = JSON.parse(localStorage.getItem('emailTemplate'));
    if (template) {
      container.querySelector('#to').value = template.to || '';
      container.querySelector('#cc').value = template.cc || '';
      container.querySelector('#bcc').value = template.bcc || '';
      container.querySelector('#subject').value = template.subject || '';
      container.querySelector('#body').value = template.body || '';
      localStorage.removeItem('emailTemplate');
    }
  }

  // Save draft button
  const saveDraftBtn = container.querySelector('#save-draft');
  saveDraftBtn.addEventListener('click', async () => {
    const sender = container.querySelector('#sender-email').value;
    const to = container.querySelector('#to').value;
    const cc = container.querySelector('#cc').value;
    const bcc = container.querySelector('#bcc').value;
    const subject = container.querySelector('#subject').value;
    const body = container.querySelector('#body').value;
    
    // Collect attachments
    const attachments = [];
    container.querySelectorAll('.attachment-item span').forEach(file => {
      attachments.push({ name: file.textContent });
    });
    
    try {
      const response = await fetch('http://localhost:5000/api/save-draft', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender,
          to,
          cc,
          bcc,
          subject,
          body,
          attachments
        })
      });
      
      if (response.ok) {
        showNotification('Draft saved successfully!');
        
        container.querySelector('#to').value = '';
        container.querySelector('#cc').value = '';
        container.querySelector('#bcc').value = '';
        container.querySelector('#subject').value = '';
        container.querySelector('#body').value = '';
        container.querySelector('#attachments-list').innerHTML = '';
      } else {
        showNotification('Failed to save draft', true);
      }
    } catch (err) {
      console.error('Error saving draft:', err);
      showNotification('Failed to save draft', true);
    }
  });

  // Drafts button
  draftsBtn.addEventListener('click', () => {
    fetch('http://localhost:5000/api/drafts')
      .then(res => res.json())
      .then(drafts => {
        if (drafts.length > 0) {
          DraftsModal(drafts, (selectedDraft) => {
            // Fill form with draft data
            container.querySelector('#sender-email').value = selectedDraft.sender || '';
            container.querySelector('#to').value = selectedDraft.to || '';
            container.querySelector('#cc').value = selectedDraft.cc || '';
            container.querySelector('#bcc').value = selectedDraft.bcc || '';
            container.querySelector('#subject').value = selectedDraft.subject || '';
            container.querySelector('#body').value = selectedDraft.body || '';
            
            // Clear attachments and re-add
            attachmentsList.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
            attachmentsList.innerHTML = '';
            if (selectedDraft.attachments && selectedDraft.attachments.length > 0) {
              selectedDraft.attachments.forEach(file => {
                const attachmentItem = document.createElement('div');
                attachmentItem.className = 'attachment-item';
                attachmentItem.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
                attachmentItem.innerHTML = `
                  <span>${file.name}</span>
                  <button type="button" class="btn-icon remove-attachment">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z"/>
                    </svg>
                  </button>
                `;
                attachmentsList.appendChild(attachmentItem);
                
                // Add remove functionality
                attachmentItem.querySelector('.remove-attachment').addEventListener('click', () => {
                  attachmentItem.remove();
                });
              });
            }
          });
        } else {
          showNotification('No drafts found', true);
        }
      })
      .catch(err => {
        console.error('Error loading drafts:', err);
        showNotification('Failed to load drafts', true);
      });
  });

  function DraftsModal(drafts, onUseDraft) {
    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'modal-overlay';
    modalOverlay.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
    
    const modalContent = document.createElement('div');
    modalContent.className = 'template-modal-content';
    modalContent.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
    modalContent.innerHTML = `
      <div class="template-modal-header">
        <h3>Saved Drafts</h3>
        <button class="template-close-modal">&times;</button>
      </div>
      <div class="template-modal-body">
        <div class="templates-list"></div>
      </div>
    `;
    
    modalOverlay.appendChild(modalContent);
    document.body.appendChild(modalOverlay);
    
    const templatesList = modalContent.querySelector('.templates-list');
    const closeModal = modalContent.querySelector('.template-close-modal');
    
    // Add drafts to list
    drafts.forEach(draft => {
      const draftItem = document.createElement('div');
      draftItem.className = 'template-item';
      draftItem.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
      draftItem.innerHTML = `
        <div class="template-info">
          <div class="template-info-name">${draft.subject || 'Untitled Draft'}</div>
          <div class="template-info-subject">${draft.body ? draft.body.substring(0, 50) + '...' : 'No content'}</div>
        </div>
        <div class="template-info-actions">
          <button class="btn-action preview-template">Preview</button>
          <button class="btn-primary use-template">Use</button>
        </div>
      `;
      
      templatesList.appendChild(draftItem);
      
      // Use draft button
      draftItem.querySelector('.use-template').addEventListener('click', () => {
        onUseDraft(draft);
        document.body.removeChild(modalOverlay);
      });
      
      // Preview draft button
      draftItem.querySelector('.preview-template').addEventListener('click', () => {
        DraftPreviewModal(draft);
      });
    });
    
    // Close modal
    closeModal.addEventListener('click', () => {
      document.body.removeChild(modalOverlay);
    });
    
    // Close when clicking outside modal
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        document.body.removeChild(modalOverlay);
      }
    });
  }

  function DraftPreviewModal(draft) {
    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'modal-overlay';
    modalOverlay.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
    
    const modalContent = document.createElement('div');
    modalContent.className = 'template-modal-content';
    modalContent.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
    modalContent.innerHTML = `
      <div class="template-modal-header">
        <h3>Draft Preview: ${draft.subject || 'Untitled Draft'}</h3>
        <button class="template-close-modal">&times;</button>
      </div>
      <div class="template-modal-body">
        <div class="email-preview">
          <div><strong>To:</strong> ${draft.to || ''}</div>
          ${draft.cc ? `<div><strong>CC:</strong> ${draft.cc}</div>` : ''}
          ${draft.bcc ? `<div><strong>BCC:</strong> ${draft.bcc}</div>` : ''}
          <div><strong>Subject:</strong> ${draft.subject || ''}</div>
          <div class="preview-body">${draft.body || ''}</div>
        </div>
      </div>
      <div class="template-modal-footer">
        <button class="btn-primary use-template">Use Draft</button>
      </div>
    `;
    
    modalOverlay.appendChild(modalContent);
    document.body.appendChild(modalOverlay);
    
    const closeModal = modalContent.querySelector('.template-close-modal');
    const useDraftBtn = modalContent.querySelector('.use-template');
    
    // Close modal
    closeModal.addEventListener('click', () => {
      document.body.removeChild(modalOverlay);
    });
    
    // Use draft button
    useDraftBtn.addEventListener('click', () => {
      // Fill form with draft data
      document.querySelector('#sender-email').value = draft.sender || '';
      document.querySelector('#to').value = draft.to || '';
      document.querySelector('#cc').value = draft.cc || '';
      document.querySelector('#bcc').value = draft.bcc || '';
      document.querySelector('#subject').value = draft.subject || '';
      document.querySelector('#body').value = draft.body || '';
      document.body.removeChild(modalOverlay);
    });
    
    // Close when clicking outside modal
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        document.body.removeChild(modalOverlay);
      }
    });
  }

  // Templates button
  templatesBtn.addEventListener('click', () => {
    fetch('http://localhost:5000/api/templates')
      .then(res => res.json())
      .then(templates => {
        if (templates.length > 0) {
          TemplatesModal(templates, (selectedTemplate) => {
            // Fill form with template data
            container.querySelector('#to').value = selectedTemplate.to || '';
            container.querySelector('#cc').value = selectedTemplate.cc || '';
            container.querySelector('#bcc').value = selectedTemplate.bcc || '';
            container.querySelector('#subject').value = selectedTemplate.subject || '';
            container.querySelector('#body').value = selectedTemplate.body || '';
          });
        } else {
          showNotification('No templates found', true);
        }
      })
      .catch(err => {
        console.error('Error loading templates:', err);
        showNotification('Failed to load templates', true);
      });
  });

  function TemplatesModal(templates, onUseTemplate) {
    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'modal-overlay';
    modalOverlay.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
    
    const modalContent = document.createElement('div');
    modalContent.className = 'template-modal-content';
    modalContent.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
    modalContent.innerHTML = `
      <div class="template-modal-header">
        <h3>Saved Templates</h3>
        <button class="template-close-modal">&times;</button>
      </div>
      <div class="template-modal-body">
        <div class="templates-list"></div>
      </div>
    `;
    
    modalOverlay.appendChild(modalContent);
    document.body.appendChild(modalOverlay);
    
    const templatesList = modalContent.querySelector('.templates-list');
    const closeModal = modalContent.querySelector('.template-close-modal');
    
    // Add templates to list
    templates.forEach(template => {
      const templateItem = document.createElement('div');
      templateItem.className = 'template-item';
      templateItem.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
      templateItem.innerHTML = `
        <div class="template-info">
          <div class="template-info-name">${template.name}</div>
          <div class="template-info-subject">${template.subject}</div>
        </div>
        <div class="template-info-actions">
          <button class="btn-action preview-template">Preview</button>
          <button class="btn-primary use-template">Use</button>
        </div>
      `;
      
      templatesList.appendChild(templateItem);
      
      // Use template button
      templateItem.querySelector('.use-template').addEventListener('click', () => {
        onUseTemplate(template);
        document.body.removeChild(modalOverlay);
      });
      
      // Preview template button
      templateItem.querySelector('.preview-template').addEventListener('click', () => {
        TemplatePreviewModal(template);
      });
    });
    
    // Close modal
    closeModal.addEventListener('click', () => {
      document.body.removeChild(modalOverlay);
    });
    
    // Close when clicking outside modal
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        document.body.removeChild(modalOverlay);
      }
    });
  }

  function TemplatePreviewModal(template) {
    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'modal-overlay';
    modalOverlay.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
    
    const modalContent = document.createElement('div');
    modalContent.className = 'template-modal-content';
    modalContent.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
    modalContent.innerHTML = `
      <div class="template-modal-header">
        <h3>Template Preview: ${template.name}</h3>
        <button class="template-close-modal">&times;</button>
      </div>
      <div class="template-modal-body">
        <div class="email-preview">
          <div><strong>To:</strong> ${template.to || ''}</div>
          ${template.cc ? `<div><strong>CC:</strong> ${template.cc}</div>` : ''}
          ${template.bcc ? `<div><strong>BCC:</strong> ${template.bcc}</div>` : ''}
          <div><strong>Subject:</strong> ${template.subject || ''}</div>
          <div class="preview-body">${template.body || ''}</div>
        </div>
      </div>
      <div class="template-modal-footer">
        <button class="btn-primary use-template">Use Template</button>
      </div>
    `;
    
    modalOverlay.appendChild(modalContent);
    document.body.appendChild(modalOverlay);
    
    const closeModal = modalContent.querySelector('.template-close-modal');
    const useTemplateBtn = modalContent.querySelector('.use-template');
    
    // Close modal
    closeModal.addEventListener('click', () => {
      document.body.removeChild(modalOverlay);
    });
    
    // Use template button
    useTemplateBtn.addEventListener('click', () => {
      // Fill form with template data
      document.querySelector('#to').value = template.to || '';
      document.querySelector('#cc').value = template.cc || '';
      document.querySelector('#bcc').value = template.bcc || '';
      document.querySelector('#subject').value = template.subject || '';
      document.querySelector('#body').value = template.body || '';
      document.body.removeChild(modalOverlay);
    });
    
    // Close when clicking outside modal
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        document.body.removeChild(modalOverlay);
      }
    });
  }

  // Check if credentials exist
  fetch('http://localhost:5000/api/credentials')
    .then(res => res.json())
    .then(data => {
      if (data.email && data.password) {
        emailInput.value = data.email;
        passInput.value = data.password;
        showCredButton = false;
        
        // Auto-hide save credentials button
        if (showSetCredsButton.parentNode) {
            showSetCredsButton.parentNode.removeChild(showSetCredsButton);
        }
      } else {
        showCredButton = true;
      }
    });

  showSetCredsButton.addEventListener('click', () => {
      const sender = emailInput.value.trim();
      let password = passInput.value.trim();
      
      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(sender)) {
          showNotification('Please enter a valid email address.', true);
          return;
      }
      
      // Validate password (remove spaces and check if empty)
      password = password.replace(/\s/g, '');
      if (!password) {
          showNotification('App password cannot be empty or contain only spaces.', true);
          return;
      }
      
      // POST to save-credentials endpoint
      fetch('http://localhost:5000/api/save-credentials', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
              email: sender, 
              password: password 
          })
      })
      .then(response => response.json())
      .then(data => {
          if (data.status === 'saved') {
              showNotification('Credentials saved successfully!');
              // Update UI without reloading
              showSetCredsButton.style.display = 'none';
          } else {
              showNotification(`Failed to save credentials: ${data.message || ''}`, true);
          }
      })
      .catch(() => {
          showNotification('Error connecting to server', true);
      });
  });

  // Form submission - REAL EMAIL API call
  async function handleFormSubmit(e) {
    e.preventDefault();
    
    // Show loading state
    const sendButton = container.querySelector('.btn-primary');
    const originalText = sendButton.textContent;
    sendButton.textContent = '';
    sendButton.classList.add('loading');
    sendButton.disabled = true;

    const form = container.querySelector('#email-form');
    const overlay = document.createElement('div');
    overlay.className = 'loading-overlay';
    overlay.innerHTML = `
      <div class="loading-spinner"></div>
    `;
    form.appendChild(overlay);
    
    // Get schedule data if exists
    const scheduleInput = container.querySelector('input[name="schedule"]');
    const scheduleTime = scheduleInput ? scheduleInput.value : null;
    
    const sender = container.querySelector('#sender-email').value;
    const password = container.querySelector('#app-password').value;
    const to = container.querySelector('#to').value;
    const cc = container.querySelector('#cc').value;
    const bcc = container.querySelector('#bcc').value;
    const subject = container.querySelector('#subject').value;
    const body = container.querySelector('#body').value;
    
    // Collect file names
    const attachments = [];
    container.querySelectorAll('.attachment-item span').forEach(file => {
      attachments.push(file.textContent);
    });

    if (!sender || !password || !to) {
      showNotification('Please fill all required fields.', true);
      // Remove loading state immediately
      if (overlay.parentNode === form) form.removeChild(overlay);
      sendButton.textContent = originalText;
      sendButton.classList.remove('loading');
      sendButton.disabled = false;
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender,
          password,
          to,
          cc,
          bcc,
          subject,
          body,
          attachments,
          schedule: scheduleTime
        })
      });

      const result = await response.json();

      if (response.ok) {
        if (result.status === 'scheduled') {
          showNotification('Email scheduled successfully!');
        } else {
          showNotification('Email sent successfully!');
        }
        
        // Reset form by clearing fields
        container.querySelector('#to').value = '';
        container.querySelector('#cc').value = '';
        container.querySelector('#bcc').value = '';
        container.querySelector('#subject').value = '';
        container.querySelector('#body').value = '';
        container.querySelector('#attachments-list').innerHTML = '';
      } else {
        showNotification('Error: ' + result.message, true);
      }
    } catch (err) {
      console.error('Failed to send email:', err);
      showNotification('An unexpected error occurred. Check your server.', true);
    } finally {
      // Remove loading overlay
      if (overlay && overlay.parentNode === form) {
        form.removeChild(overlay);
      }      

      // Reset button state
      sendButton.textContent = originalText;
      sendButton.classList.remove('loading');
      sendButton.disabled = false;
      
      // Remove schedule input if exists
      if (scheduleInput) scheduleInput.remove();
    }
  }

  // Attach the event listener
  container.querySelector('#email-form').addEventListener('submit', handleFormSubmit);

  function tryShowCredButton() {
    if (showCredButton && emailInput.value && passInput.value) {
      // Insert after password field
      const passwordGroup = container.querySelector('#app-password').closest('.form-group');
      passwordGroup.insertAdjacentElement('afterend', showSetCredsButton);
    } else {
      if (showSetCredsButton.parentNode) {
        showSetCredsButton.parentNode.removeChild(showSetCredsButton);
      }
    }
  }

  // Watch for user input in email or password
  emailInput.addEventListener('input', tryShowCredButton);
  passInput.addEventListener('input', tryShowCredButton);

  return container;
}