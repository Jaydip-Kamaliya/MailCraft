import smtplib
import os
import schedule
import time
import threading
from datetime import datetime, timedelta
from email.message import EmailMessage
import json

def send_email(sender, password, recipient, subject, body, attachments=None, cc=None, bcc=None):
    try:
        msg = EmailMessage()
        msg['From'] = sender
        msg['To'] = recipient
        msg['Subject'] = subject
        msg.set_content(body)

        # Add CC if present
        if cc:
            msg['Cc'] = cc

        # Attach all files if provided
        if attachments:
            for attachment in attachments:
                if os.path.exists(attachment):
                    with open(attachment, 'rb') as f:
                        file_data = f.read()
                        file_name = os.path.basename(attachment)
                        msg.add_attachment(file_data, maintype='application', subtype='octet-stream', filename=file_name)

        # Create final list of all recipients
        to_list = [email.strip() for email in recipient.split(',') if email.strip()]
        cc_list = [email.strip() for email in cc.split(',')] if cc else []
        bcc_list = [email.strip() for email in bcc.split(',')] if bcc else []

        all_recipients = to_list + cc_list + bcc_list

        with smtplib.SMTP_SSL('smtp.gmail.com', 465) as smtp:
            smtp.login(sender, password)
            smtp.send_message(msg, to_addrs=all_recipients)
            print(f"Sending email to: {all_recipients}")

        return True, None

    except Exception as e:
        return False, str(e)
    
    
def schedule_email(sender, password, recipient, subject, body, attachments=None, cc=None, bcc=None, send_datetime=None):
    def send_at_scheduled_time():
        success, msg = send_email(sender, password, recipient, subject, body, attachments, cc, bcc)
        if success:
            print("Scheduled email sent successfully.")
        else:
            print(f"Failed to send scheduled email: {msg}")

    if send_datetime:
        now = datetime.now()
        delay = (send_datetime - now).total_seconds()

        if delay <= 0:
            print("Scheduled time is in the past!")
            return False, "Scheduled time is in the past"

        threading.Timer(delay, send_at_scheduled_time).start()
        return True, "Email scheduled successfully"
    else:
        success, msg = send_email(sender, password, recipient, subject, body, attachments, cc, bcc)
        return success, msg

# Add this function to run the scheduler in a separate thread
def start_scheduler():
    def run_scheduler():
        while True:
            schedule.run_pending()
            time.sleep(1)
            
    thread = threading.Thread(target=run_scheduler)
    thread.daemon = True
    thread.start()

# Call this at the end of the file
start_scheduler()