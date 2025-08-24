export default function HomePage() {
  const content = document.getElementById('main-content');
  content.innerHTML = ''; // Clear existing content

  const scrollContainer = document.createElement('div');
  scrollContainer.className = 'page-scroll-container';

  const container = document.createElement('div');
  container.className = 'new-home-container fade-in';

  container.innerHTML = `
    <header class="hero-section">
      <div class="hero-content">
        <svg class="hero-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>
        <h1 class="app-title">MailCraft</h1>
        <p class="tagline">Your professional email solution</p>
      </div>
    </header>

    <section class="features-section">
      <h2 class="section-title">Powerful Features, Simplified</h2>
      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon send-schedule">
            <svg viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/><path d="M12 14l-4 4h8l-4-4z"/></svg>
          </div>
          <h3>Send & Schedule</h3>
          <p>Compose emails now and schedule them to be sent at the perfect time.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon save-draft">
            <svg viewBox="0 0 24 24"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
          </div>
          <h3>Save Drafts</h3>
          <p>Never lose your work. Save unlimited drafts and pick up right where you left off.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon save-templates">
            <svg viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>
          </div>
          <h3>Reusable Templates</h3>
          <p>Create and save email templates to streamline your workflow and ensure consistency.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon quick-access">
             <svg viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2zm-3 10h-3v3h-2v-3H8v-2h3V8h2v3h3v2z"/></svg>
          </div>
          <h3>Quick Access</h3>
          <p>Instantly use your saved drafts and templates directly from the compose form.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon save-creds">
            <svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
          </div>
          <h3>Save Credentials</h3>
          <p>Securely save your email credentials so you don't have to enter them every time.</p>
        </div>
      </div>
    </section>

    <section class="trust-section">
      <h2 class="section-title">Your Security is Our Priority</h2>
      <div class="trust-points">
        <div class="trust-point">
          <div class="trust-icon">
            <svg viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/></svg>
          </div>
          <div class="trust-text">
            <h3>App Passwords Only</h3>
            <p>We never ask for or store your main account password. MailCraft uses secure, service-specific app passwords for your safety.</p>
          </div>
        </div>
        <div class="trust-point">
          <div class="trust-icon">
            <svg viewBox="0 0 24 24"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></svg>
          </div>
          <div class="trust-text">
            <h3>End-to-End Encryption</h3>
            <p>All your data, including credentials, drafts, and templates, is encrypted both in transit and at rest.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="feedback-section">
      <h2 class="section-title">Help & Feedback</h2>
      <p class="feedback-subtitle">Have a question or a suggestion? We'd love to hear from you!</p>
      <form id="feedback-form" class="feedback-form">
        <div class="form-row">
          <div class="form-group">
            <label for="feedback-name">Your Name</label>
            <input type="text" id="feedback-name" placeholder="John Doe" required>
          </div>
          <div class="form-group">
            <label for="feedback-email">Your Email</label>
            <input type="email" id="feedback-email" placeholder="john.doe@example.com" required>
          </div>
        </div>
        <div class="form-group">
          <label for="feedback-message">Message</label>
          <textarea id="feedback-message" rows="5" placeholder="Your message..." required></textarea>
        </div>
        <button type="submit" class="btn-submit-feedback">Send Message</button>
      </form>
      <div id="feedback-success-message" class="feedback-success" style="display: none;">
        Thank you for your feedback! We'll get back to you soon.
      </div>
    </section>
  `;

  scrollContainer.appendChild(container);
  content.appendChild(scrollContainer);

  // Add event listener for the feedback form
  const feedbackForm = document.getElementById('feedback-form');
  const successMessage = document.getElementById('feedback-success-message');

  feedbackForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // In a real app, you would send this data to a server.
    // For this static page, we'll just show a success message.
    feedbackForm.style.display = 'none';
    successMessage.style.display = 'block';
  });
}
