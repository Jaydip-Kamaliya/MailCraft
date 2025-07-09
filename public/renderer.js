import Sidebar from '../src/components/Sidebar.js';
import HomePage from '../src/pages/HomePage.js';
import SendEmailPage from '../src/pages/SendEmailPage.js';

window.addEventListener('DOMContentLoaded', () => {
  // Initialize sidebar
  Sidebar((page) => {
    const content = document.getElementById('main-content');
    content.innerHTML = '';
    
    // Add fade-out animation
    content.classList.add('fade-out');
    
    setTimeout(() => {
      content.classList.remove('fade-out');
      
      if (page === 'send') {
        SendEmailPage();
      } else {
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