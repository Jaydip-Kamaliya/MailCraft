export default function SendEmailForm() {
  const container = document.createElement('div');
  container.className = 'send-email-form';

  container.innerHTML = `
    <h2>Send Email</h2>
    <form>
      <input type="email" placeholder="Your Email" required />
      <input type="password" placeholder="App Password" required />
      <input type="email" placeholder="To" required />
      <input type="text" placeholder="Subject" />
      <textarea placeholder="Message" rows="8"></textarea>
      <div class="actions">
        <button type="button" class="attach-btn">📎 Attach</button>
        <button type="submit" class="send-btn">Send ✉️</button>
      </div>
    </form>
  `;

  return container;
}