
from flask import Flask, render_template, request, jsonify
import os

app = Flask(__name__)

app.secret_key = os.environ.get(
    "SECRET_KEY",
    "habiba-birthday-local"
)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/unlock", methods=["POST"])
def unlock():
    data = request.get_json(silent=True) or {}
    date = data.get("date", "").strip()

    if date in ("1/1/2007", "01/01/2007"):
        return jsonify({"success": True})

    return jsonify({
        "success": False,
        "message": "التاريخ غير صحيح"
    }), 401


if __name__ == "__main__":
    app.run(debug=True)
