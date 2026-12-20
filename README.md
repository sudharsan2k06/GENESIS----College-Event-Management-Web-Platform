# GENESIS 2.0 — Flask Frontend

A responsive, multi-page frontend for the Department of Computer Applications, St. Thomas College of Arts & Science.

## Project structure

```text
genesis_flask/
├── app.py                         # Flask routes and site settings
├── requirements.txt
├── templates/
│   ├── _base.html                 # Shared navigation, footer and layout
│   ├── index.html                 # Homepage and About section
│   └── events.html                # Event cards, details and rulebook
└── static/
    ├── css/site.css               # All visual styles and CSS animations
    ├── js/site.js                 # Navigation, petals, sponsor popups, countdown
    ├── js/events.js               # Event details popup
    ├── images/                    # College and Japanese theme artwork
    ├── fonts/                     # Japanese display font
    └── documents/                 # Official event rulebook
```

## Run locally on Windows

```powershell
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

Open `http://127.0.0.1:5000`.

## Add the Google registration form

Open `app.py` and replace the empty value below with the published Google Forms URL:

```python
GOOGLE_FORM_URL = ""
```

All four event Register Now buttons and the event-details popup use this single setting. There is no separate HTML registration form or `/register` route. Until the URL is supplied, the buttons explain that the official link is pending.

## Editing guide

- Change page text and sections in `templates/index.html` and `templates/events.html`.
- Change colours, layout, responsive breakpoints and visual effects in `static/css/site.css`.
- Change petals, countdown, navigation and sponsor popup behaviour in `static/js/site.js`.
- Change event modal content in `static/js/events.js`.
- Replace sponsor placeholder names and profiles in both templates after the companies' approved details are supplied.

## Important confirmations before launch

1. Add the official Google Form URL to `GOOGLE_FORM_URL` in `app.py`.
2. Replace the two sponsor placeholders with their real names, logos and approved company descriptions.
3. Confirm the AI TANZŌ team structure and AM/PM values for AI TANZŌ and TECH SENSAI; the official PDF contains conflicting details and the website flags them.
4. Replace the Flask development secret key before deployment. Add CSRF protection and production server configuration.
5. The countdown currently targets 28 January 2027 at 09:00 AM IST. Change the timestamp in `static/js/site.js` if the official start time differs.

## Dependencies

No React, Node, npm, Vite or third-party JavaScript packages are required. The frontend uses Flask/Jinja templates, HTML, CSS and vanilla JavaScript.
