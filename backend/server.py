from flask import Flask, request, jsonify
from flask_cors import CORS
from mailer import send_email, schedule_email
from datetime import datetime

app = Flask(__name__)
CORS(app)  # To allow requests from Electron frontend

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
    schedule_time = data.get('schedule')  # Optional

    if schedule_time:
        # Convert schedule string to datetime
        schedule_dt = datetime.strptime(schedule_time, '%Y-%m-%d %H:%M:%S')
        schedule_email(sender, password, to, subject, body, attachments, cc, bcc, send_datetime=schedule_dt)
        return jsonify({'status': 'scheduled'})
    else:
        success, error = send_email(sender, password, to, subject, body, attachments, cc, bcc)
        if success:
            return jsonify({'status': 'sent'})
        else:
            return jsonify({'status': 'error', 'message': error}), 500

if __name__ == '__main__':
    app.run(port=5000)