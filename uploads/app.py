
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/generate-design", methods=["POST"])
def generate_design():

    data = request.get_json()

    description = data.get("description", "")
    house_type = data.get("houseType", "")
    floors = data.get("floors", "")
    budget = data.get("budget", "")

    if not description.strip():
        return jsonify({
            "success": False,
            "message": "Please enter your dream house description."
        }), 400

    result = {
        "success": True,
        "message": "Your dream house details received successfully!",
        "description": description,
        "house_type": house_type,
        "floors": floors,
        "budget": budget
    }

    return jsonify(result)


if __name__ == "__main__":
    app.run(debug=True)
