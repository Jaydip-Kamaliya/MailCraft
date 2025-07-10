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
    
    <div class="templates-grid">
      <div class="template-card">
        <div class="template-preview">
          <div class="preview-header">
            <div class="preview-sender">Your Company</div>
            <div class="preview-subject">Welcome to Our Service!</div>
          </div>
          <div class="preview-body">
            Hi [Name], We're excited to have you on board...
          </div>
        </div>
        <div class="template-name">Welcome Email</div>
        <div class="template-actions">
          <button class="btn-icon" title="Use Template">
            <svg viewBox="0 0 24 24">
              <path d="M19 7h-8v6h8V7zm2-4H3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H3V5h18v14z"/>
            </svg>
          </button>
          <button class="btn-icon" title="Edit">
            <svg viewBox="0 0 24 24">
              <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
            </svg>
          </button>
        </div>
      </div>
      
      <div class="template-card">
        <div class="template-preview">
          <div class="preview-header">
            <div class="preview-sender">Your Company</div>
            <div class="preview-subject">Monthly Newsletter</div>
          </div>
          <div class="preview-body">
            Hello [Name], Check out what's new this month...
          </div>
        </div>
        <div class="template-name">Newsletter</div>
        <div class="template-actions">
          <button class="btn-icon" title="Use Template">
            <svg viewBox="0 0 24 24">
              <path d="M19 7h-8v6h8V7zm2-4H3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H3V5h18v14z"/>
            </svg>
          </button>
          <button class="btn-icon" title="Edit">
            <svg viewBox="0 0 24 24">
              <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
            </svg>
          </button>
        </div>
      </div>
      
      <div class="template-card">
        <div class="template-preview">
          <div class="preview-header">
            <div class="preview-sender">Your Company</div>
            <div class="preview-subject">Password Reset Request</div>
          </div>
          <div class="preview-body">
            Hi [Name], We received a request to reset your password...
          </div>
        </div>
        <div class="template-name">Password Reset</div>
        <div class="template-actions">
          <button class="btn-icon" title="Use Template">
            <svg viewBox="0 0 24 24">
              <path d="M19 7h-8v6h8V7zm2-4H3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H3V5h18v14z"/>
            </svg>
          </button>
          <button class="btn-icon" title="Edit">
            <svg viewBox="0 0 24 24">
              <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
            </svg>
          </button>
        </div>
      </div>
      
      <div class="template-card">
        <div class="template-preview">
          <div class="preview-header">
            <div class="preview-sender">Your Company</div>
            <div class="preview-subject">Order Confirmation</div>
          </div>
          <div class="preview-body">
            Thank you for your order, [Name]! Your order # [OrderNumber] is confirmed...
          </div>
        </div>
        <div class="template-name">Order Confirmation</div>
        <div class="template-actions">
          <button class="btn-icon" title="Use Template">
            <svg viewBox="0 0 24 24">
              <path d="M19 7h-8v6h8V7zm2-4H3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H3V5h18v14z"/>
            </svg>
          </button>
          <button class="btn-icon" title="Edit">
            <svg viewBox="0 0 24 24">
              <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
            </svg>
          </button>
        </div>
      </div>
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

  // Add event listeners after content is injected
  document.getElementById('quick-send').addEventListener('click', () => {
    callback('send');
  });

  document.getElementById('quick-draft').addEventListener('click', () => {
    callback('drafts');
  });
}