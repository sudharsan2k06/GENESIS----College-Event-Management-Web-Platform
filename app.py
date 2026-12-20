from flask import Flask, render_template

app = Flask(__name__)
app.secret_key = "replace-with-a-long-random-secret-before-deployment"

# Paste the published Google Form URL here when the organisers provide it.
# Every event's Register Now button and the event-details popup use this one setting.
GOOGLE_FORM_URL = ""


@app.context_processor
def inject_site_settings():
    return {"google_form_url": GOOGLE_FORM_URL}


@app.get("/")
def home():
    return render_template("index.html")


@app.get("/events")
def events():
    return render_template("events.html")


if __name__ == "__main__":
    app.run(debug=True)
