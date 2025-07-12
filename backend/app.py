from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime
import dateutil.parser
from mailer import schedule_email, send_email
import smtplib
import os
import schedule
import time
import threading
from datetime import datetime, timedelta
from email.message import EmailMessage
import base64
import tempfile

app = Flask(__name__)
CORS(app)  # Allow frontend JS to call backend

@app.route('/api/send', methods=['POST'])
def send_email_api():
    data = request.get_json()
    
    # Parse schedule time if exists
    schedule_time = None
    if 'schedule' in data and data['schedule']:
        if data['schedule'] == 'now':
            schedule_time = None
        else:
            try:
                schedule_time = dateutil.parser.isoparse(data['schedule'])
            except:
                return jsonify({
                    "status": "error",
                    "message": "Invalid schedule time format"
                }), 400
    
    # Schedule/send email
    success, message = schedule_email(
        data['sender'],
        data['password'],
        data['to'],
        data['subject'],
        data['body'],
        data.get('attachments'),
        data.get('cc'),
        data.get('bcc'),
        schedule_time
    )
    
    if success:
        status = "scheduled" if schedule_time else "sent"
        return jsonify({"status": status, "message": message})
    else:
        return jsonify({"status": "error", "message": message}), 500

if __name__ == '__main__':
    app.run(port=5000)
