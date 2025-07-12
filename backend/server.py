from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_apscheduler import APScheduler
from mailer import send_email
from datetime import datetime
import uuid
from dateutil import parser

app = Flask(__name__)
CORS(app)

# Configuration for APScheduler
class Config:
    SCHEDULER_API_ENABLED = True

app.config.from_object(Config())

scheduler = APScheduler()
scheduler.init_app(app)
scheduler.start()

@app.route('/api/send', methods=['POST'])
def send():
    data = request.json

    sender = data.get('sender')
    password = data.get('password')
    to = data.get('to')
    cc = data.get('cc')
    bcc = data.get('bcc')
    subject = data.get('subject')
    body = data.get('body')
    attachments = data.get('attachments', [])
    schedule_time = data.get('schedule')

    if schedule_time:
        # Parse the datetime string
        try:
            schedule_dt = parser.isoparse(schedule_time)
            job_id = str(uuid.uuid4())

            scheduler.add_job(
                func=send_email_job,
                trigger='date',
                run_date=schedule_dt,
                id=job_id,
                args=[sender, password, to, subject, body, attachments, cc, bcc]
            )
            print(f"Scheduled email job with ID {job_id} at {schedule_dt}")
            return jsonify({'status': 'scheduled'})
        except Exception as e:
            return jsonify({'status': 'error', 'message': str(e)}), 500
    else:
        success, error = send_email(sender, password, to, subject, body, attachments, cc, bcc)
        if success:
            return jsonify({'status': 'sent'})
        else:
            return jsonify({'status': 'error', 'message': error}), 500

def send_email_job(sender, password, to, subject, body, attachments, cc, bcc):
    print(f"Running scheduled job for: {subject}")
    success, error = send_email(sender, password, to, subject, body, attachments, cc, bcc)
    if success:
        print("Scheduled email sent successfully.")
    else:
        print("Scheduled email failed:", error)

if __name__ == '__main__':
    app.run(port=5000)
