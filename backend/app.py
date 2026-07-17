from flask import Flask, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

messages = [
    {
        "id": 1,
        "name": "Demo User",
        "message": "This message came from Flask"
    }
]

@app.route("/api/messages", methods=["GET"])
def get_messages():
    print("GET /api/messages was called")
    return messages, 200

@app.route("/api/messages", methods=["POST"])
def add_message():
    data = request.get_json()
    print("Received data:", data)

    new_message = {
        "id": len(messages) + 1,
        "name": data["name"],
        "message": data["message"]
    }

    messages.append(new_message)

    print("Updated messages:", messages)

    return new_message, 201



if __name__ == "__main__":
    app.run(debug=True, port=5000)