from pathlib import Path

from flask import Flask, abort, send_from_directory


PROJECT_ROOT = Path(__file__).resolve().parent.parent
ROOT_ASSETS = {
    "app.js",
    "firebase-config.js",
    "index.html",
    "multiplayer.js",
    "style.css",
}

app = Flask(__name__, static_folder=None)


@app.get("/")
def home():
    return send_from_directory(PROJECT_ROOT, "index.html")


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/<path:asset_path>")
def serve_project_assets(asset_path):
    if asset_path in ROOT_ASSETS:
        return send_from_directory(PROJECT_ROOT, asset_path)

    if asset_path.startswith("assets/"):
        filename = asset_path[len("assets/"):]
        return send_from_directory(PROJECT_ROOT / "assets", filename)

    abort(404)


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=False)
