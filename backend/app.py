from flask import Flask, send_from_directory, request, jsonify
import os
import smtplib
from email.mime.text import MIMEText

STATIC = os.path.join(os.path.dirname(__file__), "..", "frontend", "dist")
app = Flask(__name__, static_folder=os.path.abspath(STATIC), static_url_path="")


@app.route("/")
def index():
    return send_from_directory(app.static_folder, "index.html")


@app.route("/api/send-grocery-list", methods=["POST"])
def send_grocery_list():
    data = request.get_json()
    recipient = data.get("email")
    items = data.get("items", [])

    if not recipient:
        return jsonify({"error": "Email address is required"}), 400

    lines = []
    for item in items:
        name = item.get("name", "")
        count = item.get("count", 1)
        if count > 1:
            lines.append(f"- {name} x{count}")
        else:
            lines.append(f"- {name}")

    body = "Grocery List:\n\n" + "\n".join(lines)

    smtp_host = os.environ.get("SMTP_HOST", "")
    smtp_port = int(os.environ.get("SMTP_PORT", "587"))
    smtp_user = os.environ.get("SMTP_USER", "")
    smtp_pass = os.environ.get("SMTP_PASS", "")

    if not smtp_host or not smtp_user:
        return jsonify({"error": "SMTP not configured on server"}), 500

    msg = MIMEText(body, "plain", "utf-8")
    msg["Subject"] = "Your Grocery List"
    msg["From"] = smtp_user
    msg["To"] = recipient

    try:
        with smtplib.SMTP(smtp_host, smtp_port) as server:
            server.starttls()
            server.login(smtp_user, smtp_pass)
            server.send_message(msg)
        return jsonify({"success": True})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.errorhandler(404)
def not_found(e):
    return send_from_directory(app.static_folder, "index.html")


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5001))
    app.run(debug=True, host="0.0.0.0", port=port)
