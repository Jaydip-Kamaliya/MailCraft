export default function Sidebar(callback) {
  const sidebar = document.querySelector('.sidebar');
  
  sidebar.innerHTML = `
    <div class="sidebar-header">
      <div class="logo-container">
        <svg class="logo-icon" viewBox="0 0 24 24">
          <path d="M22 4H2v16h20V4zm-2 4l-8 5-8-5V6l8 5 8-5v2z"/>
        </svg>
        <h4 class="logo">MailCraft</h4>
      </div>
      <div class="divider"></div>
    </div>
    
    <nav class="sidebar-nav">
      <button class="nav-btn" id="homeBtn">
        <svg class="nav-icon" viewBox="0 0 24 24">
          <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8h5z"/>
        </svg>
        <span>Home</span>
      </button>
      
      <button class="nav-btn" id="sendBtn">
        <svg class="nav-icon" viewBox="0 0 24 24">
          <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
        </svg>
        <span>Send Email</span>
      </button>
      
      <button class="nav-btn" id="draftsBtn">
        <svg class="nav-icon" viewBox="0 0 24 24">
          <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
        </svg>
        <span>Drafts</span>
      </button>
      
      <button class="nav-btn" id="templatesBtn">
        <svg class="nav-icon" viewBox="0 0 24 24">
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
        </svg>
        <span>Templates</span>
      </button>
      
      <button class="nav-btn" id="settingsBtn">
        <svg class="nav-icon" viewBox="0 0 24 24">
          <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/>
        </svg>
        <span>Settings</span>
      </button>
    </nav>
    
    <div class="sidebar-footer">
      <span class="developer-info">Developed by \nJaydip Kamaliya</span>
    </div>
  `;

  // Apply a new font for the app name
  const logo = sidebar.querySelector('.logo');
  logo.style.fontFamily = "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
  logo.style.letterSpacing = '1px';
  
  // Add event listeners
  document.getElementById('homeBtn').addEventListener('click', () => {
      callback('home')
      window.history.pushState({}, '', '/');
      window.dispatchEvent(new CustomEvent('popstate'));
  });

  document.getElementById('sendBtn').addEventListener('click', () => {
      callback('send')
      window.history.pushState({}, '', '/send');
      window.dispatchEvent(new CustomEvent('popstate'));
  });

  document.getElementById('draftsBtn').addEventListener('click', () => {
      callback('drafts')
      window.history.pushState({}, '', '/drafts');
      window.dispatchEvent(new CustomEvent('popstate'));
  });
  
  document.getElementById('templatesBtn').addEventListener('click', () => {
      callback('templates')
      window.history.pushState({}, '', '/templates');
      window.dispatchEvent(new CustomEvent('popstate'));
  });

  document.getElementById('settingsBtn').addEventListener('click', () => {
      callback('settings')
      window.history.pushState({}, '', '/settings');
      window.dispatchEvent(new CustomEvent('popstate'));
  });
}