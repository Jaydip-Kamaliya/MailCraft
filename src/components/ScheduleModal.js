export default function ScheduleModal(onConfirm) {
  const modal = document.createElement('div');
  modal.className = 'schedule-modal';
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
    z-index: 1001;
  `;

  const modalContent = document.createElement('div');
  modalContent.className = 'schedule-modal-content';
  modalContent.style = `
    background: white;
    padding: 30px;
    border-radius: 12px;
    max-width: 400px;
    width: 90%;
    box-shadow: 0 5px 30px rgba(0, 0, 0, 0.3);
  `;

  modalContent.innerHTML = `
    <h2 style="margin-top: 0;">Schedule Email</h2>
    <div class="form-group">
      <label for="schedule-date">Date (DD-MM-YYYY)</label>
      <input type="text" id="schedule-date" placeholder="DD-MM-YYYY" />
    </div>
    <div class="form-group">
      <label for="schedule-time">Time (HH:MM)</label>
      <input type="text" id="schedule-time" placeholder="HH:MM" />
    </div>
    <div style="margin-top: 20px; display: flex; justify-content: flex-end; gap: 10px;">
      <button id="cancel-schedule" class="btn-outline">Cancel</button>
      <button id="confirm-schedule" class="btn-primary">Schedule</button>
    </div>
  `;

  modal.appendChild(modalContent);
  document.body.appendChild(modal);

  // Close modal when clicking cancel
  modalContent.querySelector('#cancel-schedule').addEventListener('click', () => {
    document.body.removeChild(modal);
  });

    // Handle schedule confirmation
    modalContent.querySelector('#confirm-schedule').addEventListener('click', () => {
      const dateInput = modalContent.querySelector('#schedule-date').value.trim();
      const timeInput = modalContent.querySelector('#schedule-time').value.trim();
      
      let dateTime = null;
      let error = null;
      
      if (timeInput) {
        try {
          const today = new Date();
          let day = today.getDate();
          let month = today.getMonth() + 1;
          let year = today.getFullYear();
          
          // If date is provided, use it
          if (dateInput) {
            const [d, m, y] = dateInput.split('-').map(Number);
            if (d && m && y && y >= 1000 && y <= 9999 && m >= 1 && m <= 12 && d >= 1 && d <= 31) {
              day = d;
              month = m;
              year = y;
            } else {
              error = 'Invalid date. Please use DD-MM-YYYY format.';
            }
          }
          
          // Parse time
          const [hours, minutes] = timeInput.split(':').map(Number);
          
          if (!error) {
            if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
              error = 'Invalid time. Please use HH:MM format.';
            } else {
              dateTime = new Date(year, month - 1, day, hours, minutes);
            }
          }
        } catch (e) {
          error = 'Invalid format. Please use DD-MM-YYYY for date and HH:MM for time.';
        }
      } else {
        // If time is empty, ask for confirmation to send now
        if (confirm('Do you want to send the email now instead of scheduling?')) {
          dateTime = null; // meaning send now
        } else {
          return; // do nothing, keep the modal open
        }
      }
      
      if (error) {
        alert(error);
        return;
      }
      
      // Close the modal
      document.body.removeChild(modal);
      // Call the callback with the datetime
      onConfirm(dateTime);
    });

  return modal;
}