from flask import Flask, render_template, jsonify
from firebase_config import get_devices

app = Flask(__name__)

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/devices")
def devices():
    data = get_devices()
    return jsonify(data)

if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)