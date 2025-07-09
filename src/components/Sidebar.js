export default function Sidebar(callback) {
  const sidebar = document.querySelector('.sidebar');

  sidebar.innerHTML = `
    <h1 class="logo">📨 MailCraft</h1>
    <button class="nav-btn" id="sendBtn">Send Email</button>
    <button class="nav-btn" id="homeBtn">Templates</button>
    <button class="nav-btn" id="settingsBtn">Settings</button>
  `;

  document.getElementById('sendBtn').addEventListener('click', () => callback('send'));
  document.getElementById('homeBtn').addEventListener('click', () => callback('home'));
  document.getElementById('settingsBtn').addEventListener('click', () => callback('home'));
}