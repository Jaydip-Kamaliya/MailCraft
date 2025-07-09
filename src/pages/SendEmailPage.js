export default function SendEmailPage() {
  const content = document.getElementById('main-content');
  content.innerHTML = '';
  
  const sendEmailContainer = document.createElement('div');
  sendEmailContainer.className = 'send-email-container';
  
  // Add animation class
  sendEmailContainer.classList.add('fade-in');
  
  // Create and append the form
  const sendEmailForm = document.createElement('div');
  sendEmailForm.id = 'email-form-container';
  sendEmailContainer.appendChild(sendEmailForm);
  
  content.appendChild(sendEmailContainer);
  
  // Import and render the form
  import('../components/SendEmailForm.js')
    .then(module => {
      const form = module.default();
      sendEmailForm.appendChild(form);
    })
    .catch(err => {
      console.error('Error loading SendEmailForm:', err);
      sendEmailForm.innerHTML = '<p>Error loading email form. Please try again.</p>';
    });
}