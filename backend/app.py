from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow frontend JS to call backend

@app.route('/send-email', methods=['POST'])
def send_email():
    data = request.get_json()
    # Email logic (we’ll put this in mailer.py)
    print("Sending email:", data)
    return jsonify({"status": "success", "message": "Email sent!"})

if __name__ == '__main__':
    app.run(port=5000)
