export default function SettingsPage() {
  const content = document.getElementById('main-content');
  content.innerHTML = ''; // Clear previous content

  const scrollContainer = document.createElement('div');
  scrollContainer.className = 'page-scroll-container';

  const container = document.createElement('div');
  container.className = 'new-settings-container fade-in';
  
  container.innerHTML = `
    <header class="settings-hero-section">
      <div class="settings-hero-content">
        <div class="settings-hero-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
          </svg>
        </div>
        <h1 class="settings-title">Account Settings</h1>
        <p class="settings-tagline">Manage your personal information and application credentials.</p>
      </div>
    </header>

    <main class="settings-main-content">
      <div id="settings-notification-area"></div>
      <div class="credential-card">
        <div class="credential-card-header">
            <h2 class="card-title">Personal Information</h2>
            <p class="card-subtitle">This information is used to send emails on your behalf. It is stored securely and is never shared.</p>
        </div>
        <form id="credentials-form" class="credential-form">
          <div class="settings-form-group">
            <label for="personal-email">Personal Email</label>
            <input type="email" id="personal-email" placeholder="you@example.com" required autocomplete="email">
          </div>
          <div class="settings-form-group">
            <label for="app-password">App Password</label>
            <div class="password-wrapper">
              <input type="password" id="app-password" placeholder="••••••••••••••••" required autocomplete="current-password">
              <button type="button" id="toggle-password" class="password-toggle-btn" aria-label="Show password">
                <svg class="eye-icon" viewBox="0 0 24 24"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5C21.27 7.61 17 4.5 12 4.5zm0 10c-2.48 0-4.5-2.02-4.5-4.5S9.52 5.5 12 5.5s4.5 2.02 4.5 4.5-2.02 4.5-4.5 4.5zm0-7C10.62 7.5 9.5 8.62 9.5 10s1.12 2.5 2.5 2.5 2.5-1.12 2.5-2.5S13.38 7.5 12 7.5z"/></svg>
                <svg class="eye-off-icon" viewBox="0 0 24 24" style="display: none;"><path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zm7.53 4.08l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.48 0-4.5-2.02-4.5-4.5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z"/></svg>
              </button>
            </div>
          </div>
          <div class="form-actions-settings">
            <button type="submit" id="save-credentials-btn" class="btn-save-settings">
              <span class="btn-text">Save Changes</span>
              <div class="btn-loader" style="display: none;">
                <svg viewBox="0 0 24 24" class="spinner"><path d="M12,4V2A10,10 0 0,0 2,12H4A8,8 0 0,1 12,4Z" fill="currentColor"/></svg>
              </div>
            </button>
          </div>
        </form>
      </div>
    </main>
  `;
  
  scrollContainer.appendChild(container);
  content.appendChild(scrollContainer);

  // --- Logic for Settings Page ---
  const form = document.getElementById('credentials-form');
  const emailInput = document.getElementById('personal-email');
  const passwordInput = document.getElementById('app-password');
  const saveBtn = document.getElementById('save-credentials-btn');
  const togglePasswordBtn = document.getElementById('toggle-password');
  const notificationArea = document.getElementById('settings-notification-area');

  // Fetch and populate existing credentials
  const fetchCredentials = async () => {
    try {
      // NOTE: This fetch call assumes a local backend server is running.
      const response = await fetch('http://127.0.0.1:5000/api/credentials');
      if (response.ok) {
        const creds = await response.json();
        if (creds.email) emailInput.value = creds.email;
        if (creds.password) passwordInput.value = creds.password;
      } else {
        showNotification('Could not load existing credentials.', 'error');
      }
    } catch (error) {
      console.error('Fetch credentials error:', error);
      showNotification('Error connecting to the server. Please ensure the backend is running.', 'error');
    }
  };

  // Show notification message
  const showNotification = (message, type) => {
    notificationArea.innerHTML = '';
    const notification = document.createElement('div');
    notification.className = `global-notification ${type}`;
    notification.textContent = message;
    notificationArea.appendChild(notification);
    setTimeout(() => {
      notification.style.animation = 'fadeOut 0.5s forwards';
      notification.addEventListener('animationend', () => notification.remove());
    }, 4000);
  };
  
  // Handle form submission
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const btnText = saveBtn.querySelector('.btn-text');
    const btnLoader = saveBtn.querySelector('.btn-loader');

    saveBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoader.style.display = 'flex';

    try {
      // NOTE: This fetch call assumes a local backend server is running.
      const response = await fetch('http://127.0.0.1:5000/api/save-credentials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: emailInput.value,
          password: passwordInput.value
        }),
      });

      if (response.ok) {
        showNotification('Credentials saved successfully!', 'success');
      } else {
        const errorData = await response.json();
        showNotification(errorData.message || 'Failed to save credentials.', 'error');
      }
    } catch (error) {
      console.error('Save credentials error:', error);
      showNotification('Error connecting to the server.', 'error');
    } finally {
      saveBtn.disabled = false;
      btnText.style.display = 'inline';
      btnLoader.style.display = 'none';
    }
  });

  // Password visibility toggle
  togglePasswordBtn.addEventListener('click', () => {
    const eyeIcon = togglePasswordBtn.querySelector('.eye-icon');
    const eyeOffIcon = togglePasswordBtn.querySelector('.eye-off-icon');
    const isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';
    eyeIcon.style.display = isPassword ? 'none' : 'block';
    eyeOffIcon.style.display = isPassword ? 'block' : 'none';
    togglePasswordBtn.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
  });

  // Initial load
  fetchCredentials();
}