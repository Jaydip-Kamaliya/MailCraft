import Sidebar from './components/Sidebar.js';
import SendEmailPage from './pages/SendEmailPage.js';
import DraftsPage from './pages/DraftsPage.js';

export default function App() {
  // Set up the application's main layout
  document.body.innerHTML = `
    <div id="app">
      <div class="sidebar"></div>
      <main class="main-content" id="main-content"></main>
    </div>
  `;

  // --- Router: Renders the correct page based on URL ---
  const renderPage = () => {
    const path = window.location.pathname;
    const query = window.location.search;
    
    console.log('[ROUTER] Rendering page for:', path + query);
    
    // Highlight the active navigation button
    const navButtons = document.querySelectorAll('.sidebar .nav-btn');
    if (navButtons.length > 0) {
      navButtons.forEach(btn => {
        btn.classList.remove('active');
        const page = btn.dataset.page;
        if (path.includes(page)) {
          btn.classList.add('active');
        }
      });
    }

    // Render the page
    switch (path) {
      case '/drafts':
        DraftsPage();
        break;
      case '/templates':
        TemplatesPage();
        break;
      case '/send':
        SendEmailPage(query); // Pass query parameters
        break;
      default:
        SendEmailPage();
        break;
    }
  };

  // --- Event Handler: Catches navigation requests ---
  function handlePageChange(e) {
    console.log('[ROUTER] Received changePage event:', e.detail);
    if (!e.detail) {
      console.error('[ROUTER] Received changePage event without detail');
      return;
    }
    
    const { page, params = '' } = e.detail;
    const pageMap = {
      'send-email': 'send',
      'templates': 'templates',
      'drafts': 'drafts'
    };
    
    const path = `/${pageMap[page] || page}${params}`;
    console.log('[ROUTER] Navigating to:', path);
    
    if (window.location.pathname + window.location.search !== path) {
      history.pushState({}, '', path);
      renderPage();
    }
  }

  // --- Initial Setup ---
  Sidebar(); // Render the sidebar navigation
  window.addEventListener('popstate', renderPage); // Handle browser back/forward buttons
  
  // Add the event listener ONCE
  window.addEventListener('changePage', handlePageChange);
  
  renderPage(); // Render the initial page
}