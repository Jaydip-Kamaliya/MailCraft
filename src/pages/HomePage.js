export default function HomePage() {
  const content = document.getElementById('main-content');
  content.innerHTML = ''; // Clear existing content

  const scrollContainer = document.createElement('div');
  scrollContainer.className = 'page-scroll-container';

  const container = document.createElement('div');
  container.className = 'new-home-container fade-in';

  // --- Main Page Content ---
  container.innerHTML = `
    <header class="hero-section">
      <div class="hero-content">
        <svg class="hero-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>
        <h1 class="app-title">MailCraft</h1>
        <p class="tagline">Your professional email solution</p>
      </div>
    </header>

    <section class="features-section">
      <h2 class="section-title">Powerful Features, Simplified</h2>
      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon send-schedule"><svg viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg></div>
          <h3>Send & Schedule</h3><p>Compose emails now and schedule them to be sent at the perfect time.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon save-draft"><svg viewBox="0 0 24 24"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg></div>
          <h3>Save Drafts</h3><p>Never lose your work. Save unlimited drafts and pick up right where you left off.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon save-templates"><svg viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg></div>
          <h3>Reusable Templates</h3><p>Create and save email templates to streamline your workflow and ensure consistency.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon quick-access"><svg viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2zm-3 10h-3v3h-2v-3H8v-2h3V8h2v3h3v2z"/></svg></div>
          <h3>Quick Access</h3><p>Instantly use your saved drafts and templates directly from the compose form.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon save-creds"><svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg></div>
          <h3>Save Credentials</h3><p>Securely save your email credentials so you don't have to enter them every time.</p>
        </div>
      </div>
    </section>

    <section class="trust-section">
      <h2 class="section-title">Your Security is Our Priority</h2>
      <div class="trust-points">
        <div class="trust-point">
          <div class="trust-icon"><svg viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/></svg></div>
          <div class="trust-text"><h3>App Passwords Only</h3><p>We never ask for or store your main account password. MailCraft uses secure, service-specific app passwords for your safety.</p></div>
        </div>
        <div class="trust-point">
          <div class="trust-icon"><svg viewBox="0 0 24 24"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></svg></div>
          <div class="trust-text"><h3>End-to-End Encryption</h3><p>All your data, including credentials, drafts, and templates, is encrypted both in transit and at rest.</p></div>
        </div>
      </div>
    </section>

    <section class="help-section">
      <h2 class="section-title">Need Assistance?</h2>
      <p class="help-subtitle">Explore our guide or get in touch with us directly.</p>
      <div class="help-actions">
        <button id="guide-btn" class="btn-help">
          <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.89 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z"/></svg>
          <span>User Guide</span>
        </button>
        <button id="feedback-btn" class="btn-help primary">
          <svg viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
          <span>Help & Feedback</span>
        </button>
      </div>
    </section>

    <!-- Modals -->
    <div id="guide-modal" class="home-modal" style="display: none;">
      <div class="modal-content">
        <div class="modal-header">
          <h3>MailCraft User Guide</h3>
          <button class="close-modal" data-modal="guide-modal">&times;</button>
        </div>
        <div class="modal-body">
          <h4>Frequently Asked Questions</h4>
          <div class="faq-item">
            <h5>How do I schedule an email?</h5>
            <p>In the 'Compose' screen, after filling out your email details, click the 'Schedule' button instead of 'Send'. You can then pick a date and time for the email to be sent.</p>
          </div>
          <div class="faq-item">
            <h5>Where are my saved credentials stored?</h5>
            <p>Your credentials (email and app password) are stored locally on your machine in an encrypted file. We prioritize your security and never see your passwords.</p>
          </div>
          <div class="faq-item">
            <h5>What is an "App Password"?</h5>
            <p>An App Password is a 16-digit passcode that gives an app permission to access your Google Account. It's much more secure than using your main password and is required for apps like MailCraft.</p>
          </div>
          <div class="faq-item">
            <h5>How do I use a template?</h5>
            <p>From the 'Compose' screen, click the 'Templates' button. This will open a list of your saved templates. Click 'Use' on any template to populate the compose form with its content.</p>
          </div>
        </div>
      </div>
    </div>

    <div id="feedback-modal" class="home-modal" style="display: none;">
      <div class="modal-content">
        <div class="modal-header">
          <h3>Send us a Message</h3>
          <button class="close-modal" data-modal="feedback-modal">&times;</button>
        </div>
        <div class="modal-body">
          <div id="feedback-form-container">
            <form id="feedback-form" class="feedback-form">
              <div class="form-group">
                <label for="feedback-name">Your Name</label>
                <input type="text" id="feedback-name" placeholder="John Doe" required>
              </div>
              <p class="form-hint">Please provide your email credentials so we can send the feedback on your behalf.</p>
              <div class="form-row">
                <div class="form-group">
                  <label for="feedback-email">Your Email</label>
                  <input type="email" id="feedback-email" placeholder="you@example.com" required>
                </div>
                <div class="form-group">
                  <label for="feedback-password">Your App Password</label>
                  <input type="password" id="feedback-password" required>
                </div>
              </div>
              <div class="form-group">
                <label for="feedback-message">Message</label>
                <textarea id="feedback-message" rows="5" placeholder="Your question or feedback..." required></textarea>
              </div>
              <button type="submit" class="btn-submit-feedback">
                <span class="btn-text">Send Message</span>
                <span class="btn-loader" style="display: none;"></span>
              </button>
              <div id="feedback-error-message" class="feedback-error" style="display: none;"></div>
            </form>
          </div>
          <div id="feedback-success-message" class="feedback-success" style="display: none;">
            <h4>Thank you!</h4>
            <p>Your feedback has been sent successfully. We appreciate you helping us improve MailCraft.</p>
          </div>
        </div>
      </div>
    </div>
  `;

  scrollContainer.appendChild(container);
  content.appendChild(scrollContainer);

  // --- Logic for Modals and Form Submission ---
  function setupHomePageModals() {
    const guideBtn = document.getElementById('guide-btn');
    const feedbackBtn = document.getElementById('feedback-btn');
    const allModals = document.querySelectorAll('.home-modal');
    const closeButtons = document.querySelectorAll('.close-modal');

    const openModal = (modalId) => {
      const modal = document.getElementById(modalId);
      if (modal) {
        modal.style.display = 'flex';
        setTimeout(() => {
          modal.classList.add('visible');
        }, 10);
      }
    };

    const closeModal = () => {
      allModals.forEach(modal => {
        modal.classList.remove('visible');
        // Use a transitionend event listener to set display to none after the animation
        modal.addEventListener('transitionend', () => {
            if (!modal.classList.contains('visible')) {
                modal.style.display = 'none';
            }
        }, { once: true });
      });
    };

    guideBtn.addEventListener('click', () => openModal('guide-modal'));
    
    feedbackBtn.addEventListener('click', async () => {
      openModal('feedback-modal');
      // Reset form state every time it's opened
      document.getElementById('feedback-form-container').style.display = 'block';
      document.getElementById('feedback-success-message').style.display = 'none';
      const errorDiv = document.getElementById('feedback-error-message');
      errorDiv.style.display = 'none';
      errorDiv.textContent = '';
      document.getElementById('feedback-form').reset();

      // Fetch and pre-fill credentials
      try {
        const response = await fetch('http://127.0.0.1:5000/api/credentials');
        if (response.ok) {
          const creds = await response.json();
          if (creds.email) document.getElementById('feedback-email').value = creds.email;
          if (creds.password) document.getElementById('feedback-password').value = creds.password;
        }
      } catch (error) {
        console.error('Could not fetch credentials:', error);
      }
    });

    closeButtons.forEach(btn => btn.addEventListener('click', closeModal));
    
    // Close modal if the backdrop is clicked
    allModals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    });

    const feedbackForm = document.getElementById('feedback-form');
    feedbackForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const submitBtn = feedbackForm.querySelector('.btn-submit-feedback');
      const btnText = submitBtn.querySelector('.btn-text');
      const btnLoader = submitBtn.querySelector('.btn-loader');
      const errorMessageDiv = document.getElementById('feedback-error-message');
      
      btnText.style.display = 'none';
      btnLoader.style.display = 'inline-block';
      submitBtn.disabled = true;
      errorMessageDiv.style.display = 'none';

      const formData = {
        name: document.getElementById('feedback-name').value,
        email: document.getElementById('feedback-email').value,
        password: document.getElementById('feedback-password').value,
        message: document.getElementById('feedback-message').value,
      };

      try {
        const response = await fetch('http://127.0.0.1:5000/api/send-feedback', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });

        if (response.ok) {
          document.getElementById('feedback-form-container').style.display = 'none';
          document.getElementById('feedback-success-message').style.display = 'block';
        } else {
          const errorData = await response.json();
          errorMessageDiv.textContent = errorData.message || 'An unknown error occurred.';
          errorMessageDiv.style.display = 'block';
        }
      } catch (error) {
        errorMessageDiv.textContent = 'Network error. Could not connect to the server.';
        errorMessageDiv.style.display = 'block';
      } finally {
        btnText.style.display = 'inline-block';
        btnLoader.style.display = 'none';
        submitBtn.disabled = false;
      }
    });
  }

  // Initialize all event listeners
  setupHomePageModals();
}