# Adaptly Frontend

## Project Structure
- **index.html** – Login / sign‑in page (entry point).
- **step2.html** – Main landing page shown after a successful login. It contains the hero section, features, AI learning orbit, etc.
- **dashboard.html**, **assessment.html**, **quiz.html** – Additional pages linked from the navigation bar.
- **css/** – Stylesheets (`login.css` for the login page, `style.css` for the rest of the app).
- **js/** – JavaScript files (`script.js`, `effects.js`, plus page‑specific scripts).

## How to Run Locally (Windows)
1. **Backend**
   ```powershell
   cd backend
   .\venv\Scripts\activate   # activate the virtual environment
   uvicorn main:app --reload   # runs the FastAPI server on http://127.0.0.1:8000
   ```
2. **Frontend** (in a separate terminal)
   ```powershell
   cd frontend
   python -m http.server 5500   # serves the files on http://localhost:5500
   ```
   Then open `http://localhost:5500/index.html` in a browser.

## Behaviour
- Visiting `index.html` shows only the login form.
- On successful login the script stores `adaptly_logged_in` in **sessionStorage** and redirects to `step2.html`.
- `step2.html` checks the session flag and sends the user back to `index.html` if they are not authenticated.
- Logout buttons on `dashboard.html`, `assessment.html`, and other pages clear the session flag and redirect back to `index.html`.

## Notes
- All navigation links (e.g., Dashboard, Assessment, Quiz) are unchanged and continue to work after login.
- No references to a separate `login.html` file remain.
- Ensure the backend is running before using the app, as the frontend makes API calls to the FastAPI server.

