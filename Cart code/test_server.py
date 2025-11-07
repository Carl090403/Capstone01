from flask import Flask, request
from flask_cors import CORS
from firebase_admin import credentials, firestore, initialize_app
import time

# Initialize Firebase Admin with your downloaded key
cred = credentials.Certificate("/Users/manalbaya/Desktop/CEG4912/CAP/Cart code/service-account.json") 
initialize_app(cred)
db = firestore.client()

app = Flask(__name__)
CORS(app)  # ✅ Enable CORS for all routes

@app.route("/go-to-cart", methods=["POST"])
def go_to_cart():
    data = request.get_json()
    items = data.get("items", [])
    print(f"🛒 Received cart: {items}")

    for item in items:
        print(f"➡️ Simulating movement to product {item}")
        # Simulate delay for "movement"
        time.sleep(3)

        # Check signal in Firestore
        doc = db.collection("signals").document("done")
        db_status = doc.get().to_dict()
        print(f"  Current Firestore signal: {db_status}")

        # Reset after each simulated goal
        db.collection("signals").document("done").set({"status": False})
        print("  🔁 Reset status to False")

    return {"message": "Simulation complete"}, 200

@app.route("/", methods=["GET"])
def index():
    return {"status": "Local Flask Simulation running"}, 200

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
