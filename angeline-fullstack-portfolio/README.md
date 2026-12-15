# Angeline Cabije — Full-Stack Developer Portfolio

A responsive dark-futuristic portfolio built with React + Vite, Python FastAPI, and MySQL.

## Project structure

- `frontend/` — React + Vite single-page portfolio
- `backend/` — FastAPI REST API for contact form submissions
- `database/schema.sql` — MySQL database and restricted application user setup

## Requirements

- Node.js 18+
- Python 3.10+
- MySQL 8+ (or MariaDB compatible)

## 1. Set up MySQL

Open MySQL as an administrator and run the SQL in `database/schema.sql`.

**Before running it:** change `change_this_password` to a strong password. Use the same password in the backend `.env` file.

## 2. Start the backend

```bash
cd backend
python -m venv .venv
```

Activate the environment:

Windows PowerShell:
```powershell
.venv\\Scripts\\Activate.ps1
```

macOS/Linux:
```bash
source .venv/bin/activate
```

Install packages and configure environment:
```bash
pip install -r requirements.txt
cp .env.example .env
```

Edit `backend/.env` and set the correct MySQL password and database URL.

Run:
```bash
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

API documentation: http://127.0.0.1:8000/docs  
Health check: http://127.0.0.1:8000/api/health

If you want to test the frontend before configuring MySQL, set `DATABASE_URL=sqlite:///./portfolio.db` in `backend/.env`. SQLAlchemy will create a local SQLite database automatically. Switch back to MySQL for the intended deployment.

## 3. Start the frontend

Open a second terminal:
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open the local Vite URL shown in the terminal (normally http://localhost:5173).

For a different backend URL, edit `frontend/.env`:
```env
VITE_API_URL=http://localhost:8000
```

## 4. Personalize before publishing

Search `frontend/src/App.jsx` and replace:
- `your.email@example.com` with your real public contact email
- `https://github.com/` with your GitHub profile and actual project repositories
- `https://linkedin.com/` with your LinkedIn profile
- Update skills so they accurately reflect your current proficiency
- Add only certificates you have earned
- Replace project descriptions/status as your projects progress

The FishGrade entry is written as an academic capstone project. Keep it only if you are comfortable publicly presenting it. Do not publish private data, credentials, API keys, or sensitive project information.

## 5. Production notes

- Deploy the frontend to a static host such as Vercel or Netlify.
- Deploy the FastAPI backend to a Python-compatible host.
- Use a managed MySQL database or secured MySQL server.
- Set `VITE_API_URL` to the deployed HTTPS API URL and set `FRONTEND_ORIGIN` to the deployed frontend origin.
- Do not expose database credentials in frontend files.
- Add rate limiting, spam protection (such as CAPTCHA), HTTPS, backups, and monitoring before using the contact endpoint publicly.
- The contact form stores messages in MySQL; it does not send email notifications.

## API

`GET /api/health` — health check  
`POST /api/contact` — save a contact message

Example JSON:
```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "message": "Hello, I'd like to connect."
}
```
