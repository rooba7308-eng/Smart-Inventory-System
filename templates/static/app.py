
from flask import Flask, render_template, request, jsonify
from pathlib import Path
from werkzeug.utils import secure_filename

BASE_DIR = Path(__file__).resolve().parent

app = Flask(
    __name__,
    template_folder=str(BASE_DIR.parent),
    static_folder=str(BASE_DIR),
    static_url_path="/static"
)

UPLOAD_FOLDER = BASE_DIR.parent / "uploads"
UPLOAD_FOLDER.mkdir(exist_ok=True)

app.config["UPLOAD_FOLDER"] = str(UPLOAD_FOLDER)

ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg"}

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/analyze", methods=["POST"])
def analyze():
    if "image" not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    file = request.files["image"]

    if not file.filename:
        return jsonify({"error": "Please select an image"}), 400

    if "." not in file.filename or file.filename.rsplit(".", 1)[1].lower() not in ALLOWED_EXTENSIONS:
        return jsonify({"error": "Invalid image format"}), 400

    filename = secure_filename(file.filename)
    file.save(UPLOAD_FOLDER / filename)

    return jsonify({
        "status": "pending",
        "message": "Image uploaded successfully. Model integration is next."
    })

if __name__ == "__main__":
    app.run(debug=True)
