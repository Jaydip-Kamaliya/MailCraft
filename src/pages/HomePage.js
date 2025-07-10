export default function HomePage() {
  const content = document.getElementById('main-content');
  content.innerHTML = '';
  
  const scrollContainer = document.createElement('div');
  scrollContainer.className = 'page-scroll-container';

  const container = document.createElement('div');
  container.className = 'home-container fade-in';
  
  container.innerHTML = `
    <div class="welcome-card">
      <div class="welcome-header">
        <h2>Welcome to MailCraft</h2>
        <p>Your professional email solution</p>
      </div>
      
      <div class="stats-container">
        <div class="stat-card">
          <div class="stat-icon">
            <svg viewBox="0 0 24 24">
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
            </svg>
          </div>
          <div class="stat-value">24</div>
          <div class="stat-label">Emails Sent</div>
        </div>
        
        <div class="stat-card">
          <div class="stat-icon">
            <svg viewBox="0 0 24 24">
              <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
            </svg>
          </div>
          <div class="stat-value">5</div>
          <div class="stat-label">Drafts Saved</div>
        </div>
        
        <div class="stat-card">
          <div class="stat-icon">
            <svg viewBox="0 0 24 24">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
            </svg>
          </div>
          <div class="stat-value">12</div>
          <div class="stat-label">Templates</div>
        </div>
      </div>
      
      <div class="quick-actions">
        <button class="quick-action-btn" id="quick-send">
          <svg viewBox="0 0 24 24">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
          </svg>
          Compose New Email
        </button>
        
        <button class="quick-action-btn" id="quick-draft">
          <svg viewBox="0 0 24 24">
            <path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-3 10h-3v3h-2v-3H8v-2h3V8h2v3h3v2z"/>
          </svg>
          Create New Draft
        </button>
      </div>
    </div>
    
    <div class="recent-activity">
      <h3>Recent Activity</h3>
      <div class="activity-list">
        <div class="activity-item">
          <div class="activity-icon success">
            <svg viewBox="0 0 24 24">
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
            </svg>
          </div>
          <div class="activity-details">
            <div>Email sent to client@example.com</div>
            <div class="activity-time">2 hours ago</div>
          </div>
        </div>
        
        <div class="activity-item">
          <div class="activity-icon draft">
            <svg viewBox="0 0 24 24">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14z"/>
            </svg>
          </div>
          <div class="activity-details">
            <div>Draft saved: Project Proposal</div>
            <div class="activity-time">Yesterday</div>
          </div>
        </div>
        
        <div class="activity-item">
          <div class="activity-icon template">
            <svg viewBox="0 0 24 24">
              <path d="M21 4H3c-1.1 0-2 .9-2 2v13c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zM3 19V6h8v13H3zm18 0h-8V6h8v13zm-7-9.5h6V11h-6V9.5zm0 2.5h6v1.5h-6V12zm0 2.5h6V16h-6v-1.5z"/>
            </svg>
          </div>
          <div class="activity-details">
            <div>New template created: Newsletter</div>
            <div class="activity-time">3 days ago</div>
          </div>
        </div>
      </div>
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