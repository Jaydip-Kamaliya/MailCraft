export default function DraftsPage() {
  const content = document.getElementById('main-content');
  content.innerHTML = '';

  const scrollContainer = document.createElement('div');
  scrollContainer.className = 'page-scroll-container';
  
  const container = document.createElement('div');
  container.className = 'drafts-container fade-in';
  
  container.innerHTML = `
    <div class="drafts-header">
      <h2>Drafts</h2>
      <div class="header-actions">
        <div class="search-container">
          <input type="text" placeholder="Search drafts..." />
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
    
    <div class="drafts-list">
      <div class="draft-card">
        <div class="draft-header">
          <div class="draft-title">Project Proposal</div>
          <div class="draft-time">Yesterday, 4:32 PM</div>
        </div>
        <div class="draft-preview">Hi team, I've attached the proposal for our upcoming project. Please review and let me know your thoughts...</div>
        <div class="draft-actions">
          <button class="btn-outline">Edit</button>
          <button class="btn-outline delete">Delete</button>
        </div>
      </div>
      
      <div class="draft-card">
        <div class="draft-header">
          <div class="draft-title">Client Meeting Follow-up</div>
          <div class="draft-time">Jun 12, 2:15 PM</div>
        </div>
        <div class="draft-preview">Dear Alex, It was great meeting with you today. As discussed, I'm sending over the documents...</div>
        <div class="draft-actions">
          <button class="btn-outline">Edit</button>
          <button class="btn-outline delete">Delete</button>
        </div>
      </div>
      
      <div class="draft-card">
        <div class="draft-header">
          <div class="draft-title">Monthly Newsletter</div>
          <div class="draft-time">Jun 5, 10:45 AM</div>
        </div>
        <div class="draft-preview">Hello subscribers, Welcome to our June newsletter! This month we're excited to announce several new features...</div>
        <div class="draft-actions">
          <button class="btn-outline">Edit</button>
          <button class="btn-outline delete">Delete</button>
        </div>
      </div>
      
      <div class="draft-card">
        <div class="draft-header">
          <div class="draft-title">Job Application</div>
          <div class="draft-time">May 28, 3:20 PM</div>
        </div>
        <div class="draft-preview">Dear Hiring Manager, I am writing to express my interest in the Senior Developer position...</div>
        <div class="draft-actions">
          <button class="btn-outline">Edit</button>
          <button class="btn-outline delete">Delete</button>
        </div>
      </div>
    </div>
    
    <div class="empty-state" id="empty-drafts" style="display: none;">
      <svg viewBox="0 0 24 24">
        <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
      </svg>
      <h3>No drafts yet</h3>
      <p>Your saved drafts will appear here</p>
      <button class="btn-primary">Create New Draft</button>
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