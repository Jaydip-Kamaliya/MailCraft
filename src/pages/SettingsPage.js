export default function SettingsPage() {
  const content = document.getElementById('main-content');
  content.innerHTML = '';

  const scrollContainer = document.createElement('div');
  scrollContainer.className = 'page-scroll-container';
  
  const container = document.createElement('div');
  container.className = 'settings-container fade-in';
  
  container.innerHTML = `
    <h2>Settings</h2>
    
    <div class="settings-tabs">
      <div class="tab active" data-tab="account">Account</div>
      <div class="tab" data-tab="security">Security</div>
      <div class="tab" data-tab="appearance">Appearance</div>
      <div class="tab" data-tab="notifications">Notifications</div>
    </div>
    
    <div class="settings-content">
      <div class="tab-content active" id="account-tab">
        <div class="setting-group">
          <h3>Profile Information</h3>
          <div class="form-group">
            <label>Full Name</label>
            <input type="text" value="Jaydip Kamaliya" />
          </div>
          <div class="form-group">
            <label>Email</label>
            <input type="email" value="jaydip@example.com" />
          </div>
          <div class="form-group">
            <label>Profile Photo</label>
            <div class="avatar-upload">
              <div class="avatar-preview">J</div>
              <button class="btn-outline">Change Photo</button>
            </div>
          </div>
        </div>
        
        <div class="setting-group">
          <h3>Email Signature</h3>
          <textarea placeholder="Add your custom signature...">Best regards,
Jaydip Kamaliya
Software Developer</textarea>
        </div>
        
        <button class="btn-primary">Save Changes</button>
      </div>
      
      <div class="tab-content" id="security-tab">
        <div class="setting-group">
          <h3>Password</h3>
          <div class="form-group">
            <label>Current Password</label>
            <input type="password" />
          </div>
          <div class="form-group">
            <label>New Password</label>
            <input type="password" />
          </div>
          <div class="form-group">
            <label>Confirm New Password</label>
            <input type="password" />
          </div>
          <button class="btn-primary">Change Password</button>
        </div>
        
        <div class="setting-group">
          <h3>Two-Factor Authentication</h3>
          <div class="toggle-setting">
            <div>Enable two-factor authentication</div>
            <label class="switch">
              <input type="checkbox">
              <span class="slider"></span>
            </label>
          </div>
        </div>
      </div>
      
      <div class="tab-content" id="appearance-tab">
        <div class="setting-group">
          <h3>Theme</h3>
          <div class="theme-options">
            <div class="theme-option active">
              <div class="theme-preview light-theme"></div>
              <div>Light</div>
            </div>
            <div class="theme-option">
              <div class="theme-preview dark-theme"></div>
              <div>Dark</div>
            </div>
            <div class="theme-option">
              <div class="theme-preview system-theme"></div>
              <div>System</div>
            </div>
          </div>
        </div>
        
        <div class="setting-group">
          <h3>Density</h3>
          <div class="density-options">
            <div class="density-option active">Default</div>
            <div class="density-option">Comfortable</div>
            <div class="density-option">Compact</div>
          </div>
        </div>
      </div>
      
      <div class="tab-content" id="notifications-tab">
        <div class="setting-group">
          <h3>Email Notifications</h3>
          <div class="toggle-setting">
            <div>New message notifications</div>
            <label class="switch">
              <input type="checkbox" checked>
              <span class="slider"></span>
            </label>
          </div>
          <div class="toggle-setting">
            <div>Message delivery reports</div>
            <label class="switch">
              <input type="checkbox" checked>
              <span class="slider"></span>
            </label>
          </div>
          <div class="toggle-setting">
            <div>Weekly summary</div>
            <label class="switch">
              <input type="checkbox">
              <span class="slider"></span>
            </label>
          </div>
        </div>
        
        <div class="setting-group">
          <h3>Sound & Alerts</h3>
          <div class="toggle-setting">
            <div>Play sound for new messages</div>
            <label class="switch">
              <input type="checkbox" checked>
              <span class="slider"></span>
            </label>
          </div>
        </div>
      </div>
    </div>
  `;
  
  content.appendChild(container);
  
  // Add tab switching functionality
  const tabs = container.querySelectorAll('.tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active class from all tabs
      tabs.forEach(t => t.classList.remove('active'));
      
      // Add active class to clicked tab
      tab.classList.add('active');
      
      // Hide all tab content
      document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
      });
      
      // Show selected tab content
      const tabId = tab.getAttribute('data-tab');
      document.getElementById(`${tabId}-tab`).classList.add('active');
    });
  });
}