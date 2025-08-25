from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_apscheduler import APScheduler
from mailer import send_email
from datetime import datetime
import uuid
from dateutil import parser
import json
import os
from pathlib import Path
import re

USER_CREDENTIALS_FILE = "backend/user_credentials.json"
DRAFTS_FILE = "backend/drafts.json"
TEMPLATES_FILE = "backend/templates.json"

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

@app.route('/api/credentials', methods=['GET'])
def get_credentials():
    if os.path.exists(USER_CREDENTIALS_FILE):
        with open(USER_CREDENTIALS_FILE, 'r') as f:
            data = json.load(f)
            return jsonify(data)
    return jsonify({})  # Empty if nothing saved

@app.route('/api/save-credentials', methods=['POST'])
def save_credentials():
    data = request.json
    email = data.get('email')
    password = data.get('password')

    if email and password:
        # Validate email format
        if not re.match(r"[^@]+@[^@]+\.[^@]+", email):
            return jsonify({'status': 'error', 'message': 'Invalid email format'}), 400
            
        # Remove spaces from password
        password = password.replace(" ", "")
        if not password:
            return jsonify({'status': 'error', 'message': 'Password cannot be empty'}), 400

        # Ensure directory exists
        creds_dir = Path('backend')
        creds_dir.mkdir(exist_ok=True)
        
        creds = {'email': email, 'password': password}
        with open(USER_CREDENTIALS_FILE, 'w') as f:
            json.dump(creds, f)
        return jsonify({'status': 'saved'})
    return jsonify({'status': 'error', 'message': 'Email and password required'}), 400

@app.route('/api/drafts', methods=['GET'])
def get_drafts():
    if os.path.exists(DRAFTS_FILE):
        with open(DRAFTS_FILE, 'r') as f:
            return jsonify(json.load(f))
    return jsonify([])

@app.route('/api/drafts/<draft_id>', methods=['DELETE'])
def delete_draft(draft_id):
    if os.path.exists(DRAFTS_FILE):
        with open(DRAFTS_FILE, 'r') as f:
            drafts = json.load(f)
        
        # Filter out the deleted draft
        updated_drafts = [d for d in drafts if d['id'] != draft_id]
        
        with open(DRAFTS_FILE, 'w') as f:
            json.dump(updated_drafts, f)
        
        return jsonify({'status': 'deleted'})
    return jsonify({'status': 'error'}), 404

@app.route('/api/save-draft', methods=['POST'])
def save_draft():
    data = request.json
    if not data:
        return jsonify({'status': 'error'}), 400
    
    # Generate draft ID
    draft_id = str(uuid.uuid4())
    draft = {
        'id': draft_id,
        'sender': data.get('sender'),
        'to': data.get('to'),
        'cc': data.get('cc'),
        'bcc': data.get('bcc'),
        'subject': data.get('subject'),
        'body': data.get('body'),
        'attachments': data.get('attachments', []),
        'createdAt': datetime.now().isoformat()
    }
    
    # Load existing drafts
    drafts = []
    if os.path.exists(DRAFTS_FILE):
        with open(DRAFTS_FILE, 'r') as f:
            drafts = json.load(f)
    
    # Add new draft
    drafts.append(draft)
    
    # Save back to file
    with open(DRAFTS_FILE, 'w') as f:
        json.dump(drafts, f)
    
    return jsonify({'status': 'saved', 'id': draft_id})

@app.route('/api/templates', methods=['GET'])
def get_templates():
    if os.path.exists(TEMPLATES_FILE) and os.path.getsize(TEMPLATES_FILE) > 0:
        try:
            with open(TEMPLATES_FILE, 'r') as f:
                return jsonify(json.load(f))
        except json.JSONDecodeError:
            return jsonify([])
    return jsonify([])

@app.route('/api/templates/<template_id>', methods=['DELETE'])
def delete_template(template_id):
    if os.path.exists(TEMPLATES_FILE):
        with open(TEMPLATES_FILE, 'r') as f:
            templates = json.load(f)
        
        updated_templates = [t for t in templates if t['id'] != template_id]
        
        with open(TEMPLATES_FILE, 'w') as f:
            json.dump(updated_templates, f)
        
        return jsonify({'status': 'deleted'})
    return jsonify({'status': 'error'}), 404

@app.route('/api/save-template', methods=['POST'])
def save_template():
    data = request.json
    if not data:
        return jsonify({'status': 'error'}), 400
    
    # Ensure templates directory exists
    templates_dir = Path('backend')
    templates_dir.mkdir(exist_ok=True)
    
    # Initialize templates list
    templates = []
    
    # Load existing templates
    if os.path.exists(TEMPLATES_FILE) and os.path.getsize(TEMPLATES_FILE) > 0:
        try:
            with open(TEMPLATES_FILE, 'r') as f:
                templates = json.load(f)
        except json.JSONDecodeError:
            pass
    
    # Generate template ID
    template_id = data.get('id') or str(uuid.uuid4())
    
    # Create template with default name if missing
    name = data.get('name') or f"Template {len(templates) + 1}"
    
    template = {
        'id': template_id,
        'name': name,
        'to': data.get('to') or '',
        'cc': data.get('cc') or '',
        'bcc': data.get('bcc') or '',
        'subject': data.get('subject') or '',
        'body': data.get('body') or '',
        'createdAt': datetime.now().isoformat(),
        'updatedAt': datetime.now().isoformat()
    }
    
    # Update or add new template
    updated = False
    for i, t in enumerate(templates):
        if t['id'] == template_id:
            templates[i] = template
            updated = True
            break
    
    if not updated:
        templates.append(template)
    
    # Save back to file
    try:
        with open(TEMPLATES_FILE, 'w') as f:
            json.dump(templates, f, indent=2)
        return jsonify({'status': 'saved', 'id': template_id})
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)}), 500

@app.route('/api/send-feedback', methods=['POST'])
def send_feedback():
    """
    Handles feedback submission from the home page.
    Sends an email to a predefined address using the user's credentials.
    """
    data = request.json
    user_name = data.get('name')
    sender_email = data.get('email')
    sender_password = data.get('password')
    message = data.get('message')

    # --- Basic validation ---
    if not all([user_name, sender_email, sender_password, message]):
        return jsonify({'status': 'error', 'message': 'All fields are required.'}), 400

    # --- Hardcoded recipient for security ---
    feedback_recipient = "jaydipkamaliya36@gmail.com"
    feedback_subject = f"MailCraft Feedback by {user_name}"
    
    # --- Construct a more informative email body ---
    feedback_body = f"""
    New feedback received from a MailCraft user.

    From Name: {user_name}
    From Email: {sender_email}
    -----------------------------------

    Message:
    {message}
    """

    # --- Use the existing mailer function to send the email ---
    success, error = send_email(
        sender=sender_email,
        password=sender_password,
        recipient=feedback_recipient,
        subject=feedback_subject,
        body=feedback_body
    )

    if success:
        return jsonify({'status': 'sent'})
    else:
        # Provide a user-friendly error message
        error_message = f"Failed to send feedback. Please double-check your credentials. (Error: {error})"
        return jsonify({'status': 'error', 'message': error_message}), 500

if __name__ == '__main__':
    app.run(port=5000)
