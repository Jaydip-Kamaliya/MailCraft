export default function PreviewModal(emailData, onSend, onSchedule) {
  const modal = document.createElement('div');
  modal.className = 'preview-modal';
  modal.style = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
  `;

  const modalContent = document.createElement('div');
  modalContent.className = 'preview-modal-content';
  modalContent.style = `
    background: white;
    padding: 30px;
    border-radius: 12px;
    max-width: 700px;
    width: 90%;
    max-height: 90vh;
    overflow-y: auto;
    box-shadow: 0 5px 30px rgba(0, 0, 0, 0.3);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  `;

  modalContent.innerHTML = `
    <div style="margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center;">
      <h2>Email Preview</h2>
      <button id="close-preview" class="btn-icon" style="background: #f1f1f1;">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
          <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z"/>
        </svg>
      </button>
    </div>
    
    <div class="preview-email">
      <div><strong>From:</strong> ${emailData.sender || 'Not provided'}</div>
      <div><strong>To:</strong> ${emailData.to || 'Not provided'}</div>
      ${emailData.cc ? `<div><strong>CC:</strong> ${emailData.cc}</div>` : ''}
      ${emailData.bcc ? `<div><strong>BCC:</strong> ${emailData.bcc}</div>` : ''}
      <div><strong>Subject:</strong> ${emailData.subject || '(No subject)'}</div>
      <div style="margin-top: 20px; border-top: 1px solid #eee; padding-top: 20px;">
        ${emailData.body ? emailData.body.replace(/\n/g, '<br>') : '<em>No message body</em>'}
      </div>
    </div>
    
    <div class="preview-actions" style="margin-top: 30px; display: flex; justify-content: flex-end; gap: 15px;">
      <button id="schedule-btn" class="btn-outline">Schedule</button>
      <button id="send-btn" class="btn-primary">Send</button>
    </div>
  `;

  modal.appendChild(modalContent);
  document.body.appendChild(modal);

  // Close modal when clicking on close button
  modalContent.querySelector('#close-preview').addEventListener('click', () => {
    document.body.removeChild(modal);
  });

  // Handle send button
  modalContent.querySelector('#send-btn').addEventListener('click', () => {
    onSend();
    document.body.removeChild(modal);
  });

  // Handle schedule button
  modalContent.querySelector('#schedule-btn').addEventListener('click', () => {
    onSchedule();
    document.body.removeChild(modal);
  });

    const sendBtn = modalContent.querySelector('#send-btn');
    const scheduleBtn = modalContent.querySelector('#schedule-btn');

    const requiredFields = ['sender', 'to'];
    const isValid = requiredFields.every(field => emailData[field]?.trim());

    if (!isValid) {
      sendBtn.disabled = true;
      scheduleBtn.disabled = true;
      
      const tooltip = document.createElement('span');
      tooltip.className = 'tooltiptext';
      tooltip.textContent = 'Missing required fields: Sender and To';
      
      const tooltipContainer = document.createElement('div');
      tooltipContainer.className = 'tooltip';
      tooltipContainer.appendChild(sendBtn.cloneNode(true));
      tooltipContainer.appendChild(tooltip);
      
      sendBtn.replaceWith(tooltipContainer);
      sendBtn.disabled = true;
    }

  return modal;
}