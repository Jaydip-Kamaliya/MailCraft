import Sidebar from './components/Sidebar.js';
import SendEmail from './pages/SendEmail.js';

const App = () => {
  document.body.innerHTML = `
    <div class="app-container">
      <div class="sidebar"></div>
      <div class="content-area" id="content"></div>
    </div>
  `;

  Sidebar(); // Loads sidebar in .sidebar
  SendEmail(); // Loads default page
};

export default App;
