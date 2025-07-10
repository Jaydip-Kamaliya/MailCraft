import Sidebar from '../src/components/Sidebar.js';
import HomePage from '../src/pages/HomePage.js';
import SendEmailPage from '../src/pages/SendEmailPage.js';
import DraftsPage from '../src/pages/DraftsPage.js';
import TemplatesPage from '../src/pages/TemplatesPage.js';
import SettingsPage from '../src/pages/SettingsPage.js';

window.addEventListener('DOMContentLoaded', () => {
  // Initialize sidebar
  Sidebar((page) => {
    const content = document.getElementById('main-content');
    content.innerHTML = '';
    
    // Add fade-out animation
    content.classList.add('fade-out');
    
    setTimeout(() => {
      content.classList.remove('fade-out');
      
      // Load the requested page
      switch (page) {
        case 'home':
          HomePage();
          break;
        case 'send':
          SendEmailPage();
          break;
        case 'drafts':
          DraftsPage();
          break;
        case 'templates':
          TemplatesPage();
          break;
        case 'settings':
          SettingsPage();
          break;
        default:
          HomePage();
      }
      
      // Add fade-in animation
      content.classList.add('fade-in');
      
      setTimeout(() => {
        content.classList.remove('fade-in');
      }, 300);
    }, 200);
  });
  
  // Load home page by default
  HomePage();
});