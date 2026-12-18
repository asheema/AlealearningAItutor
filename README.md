# Alea-inspired Learning Platform

A responsive learning-platform starter with learner registration, login, dashboard, course catalogue, lessons, quizzes, resource uploads and an OpenAI-powered tutor chat.

This is an independent project inspired by modern learning-platform patterns. It is **not** an exact copy of Alea Learning and is not affiliated with Alea. Use your own brand assets, copy and course content.

## Run locally

Requires Python 3.10+.

```bash
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate
pip install -r requirements.txt
```

Set environment variables (do not commit secrets):

```bash
export SECRET_KEY="replace-with-a-long-random-secret"
export OPENAI_API_KEY="your-openai-api-key"
```

On Windows PowerShell use `$env:SECRET_KEY="..."` and `$env:OPENAI_API_KEY="..."`.

Run:

```bash
python app.py
```

Open http://127.0.0.1:5000

## Deploy

This is a Flask app, not a static GitHub Pages site. GitHub stores the source code; deploy the app to a Python host such as Render, Railway, or another Flask-compatible host.

- Build/install command: `pip install -r requirements.txt`
- Start command: `gunicorn app:app`
- Set `SECRET_KEY` and `OPENAI_API_KEY` as private environment variables.
- Configure persistent disk/database storage for production.

## Included

- Student registration and login
- Dashboard with enrolled courses and quiz history
- Course catalogue, enrollment and lesson completion
- Seeded sample courses and quizzes
- AI tutor chat with persistent per-user conversation history (requires `OPENAI_API_KEY`)
- Source-aware keyword retrieval over uploaded CSV, Excel, JSON, PDF, TXT and Markdown files
- File-name source references and basic messy-data profiling (missing values, duplicate rows, column normalization)
- Per-user resource upload area (CSV, Excel, JSON, PDF, TXT, Markdown)
- Responsive desktop/mobile UI

## Important limitations before production

This is a starter project, not a complete commercial learning management system:
- The tutor extracts text and bounded table samples from the signed-in user's CSV, Excel, JSON, PDF, TXT and Markdown resources and includes that context in the AI request.
- Large tables are sampled (not exhaustively queried); scanned PDFs need OCR. For production, replace bounded context with chunked retrieval/embeddings and database-aware querying.
- Uploaded file listing exists, but no file deletion/download or antivirus scanning is included.
- No password reset, email verification, admin/teacher dashboard, payment integration, course authoring UI, or role-based admin controls yet.
- SQLite is suitable for local demos; use managed PostgreSQL and persistent storage for production.
- Add CSRF protection, rate limiting, secure cookies, upload malware scanning, backups, audit logs and privacy controls before public launch.
- The sample course and pricing text are placeholders, not Alea's official curriculum or prices.
- Scanned PDFs need OCR. Current upload page stores files but does not parse them.
- The OpenAI API is billed separately. Keep API keys in host secrets, never in GitHub.

## GitHub

Upload the project files to a GitHub repository. Do not commit `.env`, database files, or user uploads.


## Adaptive AI tutor additions

The tutor now includes an explainable recommendation endpoint (`/api/tutor/recommendations`). It uses each signed-in learner's course enrolments, completed lessons and latest quiz scores to recommend a next lesson, targeted review, practice quiz or new course. The tutor receives this progress context so it can suggest a realistic next step. The tutor page also displays lesson progress and supports optional browser speech-to-text and read-aloud where the browser provides the Web Speech APIs.

Recommendations are rule-based and transparent; they are not a validated psychometric mastery model. Voice support varies by browser/device. Human live-teacher support, official curriculum mapping and production-grade placement testing are not included.
