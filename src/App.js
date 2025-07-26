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
    const renderPage = () => {
      console.log('[ROUTER] Rendering page for:', window.location.pathname + window.location.search)};
    
    // Highlight the active navigation button
    document.querySelectorAll('.sidebar .nav-btn').forEach(btn => {
      btn.classList.remove('active');
      const page = btn.dataset.page;
      if (path.includes(page)) {
        btn.classList.add('active');
      }
    });

    // Render the page
    switch (path) {
      case '/drafts':
        DraftsPage();
        break;
      case '/send':
        SendEmailPage(query); // Pass query parameters
        break;
      default:
        SendEmailPage();
        break;
    }
  };

  // Temporary debug helper
  document.addEventListener('changePage', (e) => {
    console.log('[GLOBAL] changePage event caught', e.detail);
  }, true); // Use capturing phase to catch all events

  // --- Event Listener: Catches navigation requests ---
  document.addEventListener('changePage', (e) => {
    console.log('[ROUTER] Received changePage event:', e.detail);
    
    const { page, params = '' } = e.detail;
    const pageMap = {
      'send-email': 'send',
      'drafts': 'drafts'
    };
    
    const path = `/${pageMap[page] || page}${params}`;
    console.log('[ROUTER] Navigating to:', path);
    
    if (window.location.pathname + window.location.search !== path) {
      history.pushState({}, '', path);
      renderPage();
    } else {
      console.log('[ROUTER] Already on target page');
    }
  });

  // --- Initial Setup ---
  Sidebar(); // Render the sidebar navigation
  window.addEventListener('popstate', renderPage); // Handle browser back/forward buttons
  renderPage(); // Render the initial page
}