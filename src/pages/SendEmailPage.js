export default function SendEmailPage(query = '') {
  console.log('[SEND PAGE] Loading SendEmailPage with query:', query);
  const content = document.getElementById('main-content');
  content.innerHTML = '';
  
  const sendEmailContainer = document.createElement('div');
  sendEmailContainer.className = 'send-email-container';
  sendEmailContainer.classList.add('fade-in');
  
  const sendEmailForm = document.createElement('div');
  sendEmailForm.id = 'email-form-container';
  sendEmailContainer.appendChild(sendEmailForm);
  
  content.appendChild(sendEmailContainer);
  
  // Import and render the form with query parameter
  import('../components/SendEmailForm.js')
    .then(module => {
      console.log('[SEND PAGE] Loaded SendEmailForm');
      const form = module.default(query);
      sendEmailForm.appendChild(form);
    })
    .catch(err => {
      console.error('[SEND PAGE] Error loading SendEmailForm:', err);
      sendEmailForm.innerHTML = '<p>Error loading email form. Please try again.</p>';
    });
}