import Sidebar from '../src/components/Sidebar.js';
import HomePage from '../src/pages/HomePage.js';
import SendEmailPage from '../src/pages/SendEmailPage.js';

window.addEventListener('DOMContentLoaded', () => {
  Sidebar((page) => {
    const content = document.getElementById('main-content');
    content.innerHTML = '';
    if (page === 'send') SendEmailPage();
    else HomePage();
  });
  HomePage();
});