# 🛡️ CyberShield v2

A modern password security analyzer built with **Flask**, **Python**, **HTML**, **CSS**, and **JavaScript**.

CyberShield analyzes password strength in real time, estimates entropy, provides a security score, detects common weaknesses, and generates actionable recommendations to help users create stronger passwords.

---

## ✨ Features

- 🔒 Real-time password strength analysis
- 📊 Security score (0–100)
- 📈 Password entropy calculation
- ⏳ Estimated password crack time
- 🔍 Common password detection
- 🔁 Sequential and repeated character detection
- 💡 Personalized security recommendations
- 📱 Responsive modern UI
- 🧪 Unit tests with Pytest
- 🐳 Docker support
- ⚙️ GitHub Actions CI

---

## 🛠️ Tech Stack

### Backend

- Python
- Flask

### Frontend

- HTML5
- CSS3
- JavaScript

### DevOps

- Docker
- GitHub Actions
- Git

### Testing

- Pytest

---

## 📂 Project Structure

```text
CyberShield-v2/
│
├── app.py
├── requirements.txt
├── Dockerfile
├── docker-compose.yml
│
├── services/
│   ├── password_checker.py
│   └── scoring.py
│
├── static/
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── home.js
│       └── report.js
│
├── templates/
│   ├── index.html
│   └── report.html
│
├── tests/
│   ├── test_password_checker.py
│   └── test_scoring.py
│
└── README.md
```

---

## 🚀 Installation

Clone the repository:

```bash
git clone https://github.com/Devanshsainn/password-leak-checker.git
```

Go to the project folder:

```bash
cd password-leak-checker
```

Create a virtual environment:

### Windows

```bash
python -m venv venv
venv\Scripts\activate
```

### macOS/Linux

```bash
python3 -m venv venv
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run the application:

```bash
python app.py
```

Open:

```
http://localhost:5000
```

---

## 🧪 Running Tests

```bash
pytest
```

---

## 🐳 Run with Docker

Build:

```bash
docker build -t cybershield .
```

Run:

```bash
docker run -p 5000:5000 cybershield
```

Or use Docker Compose:

```bash
docker compose up --build
```

---

## ⚙️ GitHub Actions

Every push automatically:

- Installs dependencies
- Runs all unit tests
- Reports build status

---

## 📸 Screenshots

### 🏠 Home Page

The landing page of CyberShield v2 where users can enter a password and view live strength analysis.

![Home Page](docs/screenshots/home-page.png)

---

### ✨ Features

Overview of CyberShield's core features, including real-time analysis, entropy calculation, and security recommendations.

![Features](docs/screenshots/features.png)

---

### 🔍 Password Analysis

Live password strength analysis with dynamic scoring and validation checks.

![Password Analysis](docs/screenshots/password-analysis.png)

---

### 📊 Security Report

Comprehensive security report displaying the password score, entropy, estimated crack time, and personalized recommendations.

![Security Report](docs/screenshots/report-page.png)

---

### 🐳 Docker Support

CyberShield running successfully inside a Docker container.

![Docker Running](docs/screenshots/docker-running.png)

---

### ✅ GitHub Actions

Automated CI pipeline running unit tests on every push and pull request.

![GitHub Actions](docs/screenshots/github-actions-success.png)

---

## 🎯 Future Improvements

- Have I Been Pwned API integration
- Password history
- User authentication
- Password generator
- Dark/Light mode
- AI-powered password recommendations
- Export reports as PDF

---

## 👨‍💻 Author

**Devansh Saini**

B.Tech Computer Science Student

Interested in:

- Cybersecurity
- DevOps
- Cloud Computing
- Python Development

GitHub:

https://github.com/Devanshsainn

---

## ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub.

---

## 📄 License

This project is licensed under the MIT License.