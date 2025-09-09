# MailCraft  
*Your professional email solution*

[![Made with Electron](https://img.shields.io/badge/Made%20with-Electron-47848F?logo=electron)](https://www.electronjs.org/)  
[![Backend Python](https://img.shields.io/badge/Backend-Python%203.11-3776AB?logo=python)](https://www.python.org/)  
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)  

---

## 🚀 Overview
**MailCraft** is a modern application for sending and managing emails with a clean desktop-like UI.  
It combines the power of **Electron** for the frontend and **Python (Flask)** for the backend.  

With MailCraft, you can:
- Compose and send emails instantly.  
- Save and reuse templates.  
- Schedule emails for later delivery.  
- Manage and store credentials securely.  

This project is designed as a **developer setup** (not yet packaged into .exe/.dmg), perfect for learning **Electron + Python integration**.

---

## ✨ Features
- 📨 **Send Emails** with attachments.  
- 📝 **Template Manager** – create, edit, reuse email templates.  
- ⏰ **Email Scheduling** – plan emails ahead of time.  
- 🔒 **Credential Manager** – save email & app password securely.  
- 🎨 **Modern UI** – smooth, minimal design with React/Electron.  

---

## 🖼️ Screenshots

### Home Page  
![Home Page Screenshot](screenshots/home.png)  

### Send Email Page  
![Send Email Page Screenshot](screenshots/sendemail.png)  

### Drafts Page  
![Drafts Page Screenshot](screenshots/drafts.png)  

### Templates Page  
![Templates Page Screenshot](screenshots/templates.png)  

### Settings Page  
![Settings Page Screenshot](screenshots/settings.png)  

---

## 📦 Getting Started

### 🔹 Prerequisites
- Node.js ≥ 18  
- Python ≥ 3.10  
- pip (Python package manager)  

### 🔹 Clone the Repository
```bash
git clone https://github.com/Jaydip-Kamaliya/mailcraft.git
cd mailcraft
```

### Install Dependencies
```bash
# Install JS dependencies
npm install

# Install Python dependencies
cd backend
pip install -r requirements.txt
```

### Run in Development Mode
```bash
# Start backend (Flask server)
python backend/server.py

# In another terminal, start Electron
npm start
```

👉 This will launch the Flask backend and open the Electron app with your frontend.

---

## 🤝 Contributing
We welcome **contributions** !! Please feel free to:
- Fork the project
- Create a feature branch
- Commit your changes
- Push to the branch 
- Open a Pull Request

---

## ⚡ Tech Stack

- **Frontend/UI**: Electron, React, JavaScript, CSS
- **Backend**: Python (Flask)
- **Email Sending**: Python smtplib (mailer.py)
- **State/Data**: JSON-based storage for templates & credentials

---

## 🧑‍💻 Author

**Jaydip Kamaliya**  
- GitHub : [Jaydip-Kamaliya](https://github.com/Jaydip-Kamaliya)  
- X : [@JaydipKamaliya_](https://x.com/JaydipKamaliya_)

---

## 📜 License

This project is licensed under the MIT License.  
You are free to use, modify, and distribute it with attribution.