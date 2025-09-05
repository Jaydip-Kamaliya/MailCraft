export default function DraftsPage() {
  const content = document.getElementById('main-content');
  content.innerHTML = '';

  const scrollContainer = document.createElement('div');
  scrollContainer.className = 'page-scroll-container';
  
  const container = document.createElement('div');
  container.className = 'drafts-container fade-in';
  container.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

  let allDrafts = [];
  
  // Set the basic HTML structure for the page
  container.innerHTML = `
    <div class="drafts-header">
      <h2>Drafts</h2>
      <div class="header-actions">
        <div class="search-container">
          <input type="text" id="draft-search" placeholder="Search drafts..." />
          <svg viewBox="0 0 24 24">
            <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
          </svg>
        </div>
        <button class="btn-icon" id="sort-drafts">
          <svg viewBox="0 0 24 24">
            <path d="M3 18h6v-2H3v2zM3 6v2h18V6H3zm0 7h12v-2H3v2z"/>
          </svg>
        </button>
      </div>
    </div>
    
    <div class="drafts-list" id="drafts-list"></div>
    
    <div class="empty-state" id="empty-drafts" style="display: none;">
      <svg viewBox="0 0 24 24">
        <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
      </svg>
      <h3>No drafts yet</h3>
      <p>You can save drafts from the Send Email page</p>
    </div>
  `;

  // Get references to elements AFTER they have been created by innerHTML
  const draftsList = container.querySelector('#drafts-list');
  const searchInput = container.querySelector('#draft-search');

  // --- Helper Functions ---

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

  function renderDrafts(drafts) {
    const emptyState = container.querySelector('#empty-drafts');
    
    if (drafts.length === 0) {
      draftsList.innerHTML = '';
      emptyState.style.display = 'flex';
      return;
    }
    
    emptyState.style.display = 'none';
    draftsList.innerHTML = '';
    
    drafts.forEach(draft => {
      const draftCard = document.createElement('div');
      draftCard.className = 'draft-card';
      draftCard.dataset.id = draft.id;
      
      // Updated draft card layout with only delete button
      draftCard.innerHTML = `
        <div class="draft-header">
          <div class="draft-title">${draft.subject || 'No Subject'}</div>
          <div class="draft-time">${formatDate(draft.createdAt)}</div>
        </div>
        <div class="draft-preview">${draft.body.substring(0, 100)}...</div>
        <div class="draft-actions">
          <button class="btn-outline delete delete-draft">
            Delete
          </button>
        </div>
      `;
      
      draftsList.appendChild(draftCard);
    });
  }

  function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
  
  // We now use this single function for the preview modal.
  function showDraftPreview(draft) {
    const modal = document.createElement('div');
    modal.className = 'draft-preview-modal';
    modal.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
    modal.innerHTML = `
      <div class="modal-content">
        <div class="modal-header">
          <h3>${draft.subject || 'No Subject'}</h3>
          <button class="close-modal">&times;</button>
        </div>
        <div class="modal-body">
          <p><strong>To:</strong> ${draft.to || ''}</p>
          ${draft.cc ? `<p><strong>CC:</strong> ${draft.cc}</p>` : ''}
          ${draft.bcc ? `<p><strong>BCC:</strong> ${draft.bcc}</p>` : ''}
          <div class="draft-body">${draft.body}</div>
          ${draft.attachments.length > 0 ? `
            <div class="attachments">
              <strong>Attachments:</strong>
              <ul>
                ${draft.attachments.map(a => `<li>${a.name}</li>`).join('')}
              </ul>
            </div>
          ` : ''}
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    modal.querySelector('.close-modal').addEventListener('click', () => {
      modal.remove();
    });

    // Close when clicking outside modal
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.remove();
      }
    });
  }

  async function fetchDrafts() {
    try {
      const response = await fetch('http://localhost:5000/api/drafts');
      if (!response.ok) throw new Error('Failed to fetch drafts');
      
      const drafts = await response.json();
      allDrafts = drafts;
      renderDrafts(drafts);
    } catch (error) {
      console.error('Error fetching drafts:', error);
      showNotification('Failed to load drafts', true); 
      renderDrafts([]);
    }
  }

  // Confirmation modal function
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
      callback();
      confirmModal.remove();
    });
  }

  // --- Event Listeners ---

  // Search functionality
  searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = allDrafts.filter(draft => 
      draft.subject?.toLowerCase().includes(term) || 
      draft.body?.toLowerCase().includes(term)
    );
    renderDrafts(filtered);
  });

  // A single, combined listener for preview and delete actions.
  draftsList.addEventListener('click', async (e) => {
    const draftCard = e.target.closest('.draft-card');
    if (!draftCard) return;

    const draftId = draftCard.dataset.id;
    const draft = allDrafts.find(d => d.id === draftId);
    if (!draft) return;

    // Action 1: Delete button clicked
    if (e.target.classList.contains('delete-draft')) {
      showConfirmation('Are you sure you want to delete this draft?', async () => {
        try {
          const response = await fetch(`http://localhost:5000/api/drafts/${draftId}`, {
            method: 'DELETE'
          });
          if (!response.ok) throw new Error('Failed to delete draft');
          
          allDrafts = allDrafts.filter(d => d.id !== draftId);
          renderDrafts(allDrafts);
          showNotification('Draft deleted successfully');
        } catch (error) {
          console.error('Error deleting draft:', error);
          showNotification('Failed to delete draft', true);
        }
      });
      return;
    }
    
    // Action 2: Card clicked for preview
    if (!e.target.closest('.draft-actions')) {
      showDraftPreview(draft);
    }
  });

  // Fetch the initial data
  fetchDrafts();

  // Add the fully constructed page to the DOM
  scrollContainer.appendChild(container);
  content.appendChild(scrollContainer);
}