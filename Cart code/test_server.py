from flask import Flask, request
from flask_cors import CORS
from firebase_admin import credentials, firestore, initialize_app
import time
import threading

# -------------------------------
# Firebase + Flask initialization
# -------------------------------
cred = credentials.Certificate("/Users/manalbaya/Desktop/CEG4912/CAP/Cart code/service-account.json")
initialize_app(cred)
db = firestore.client()

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes


# -------------------------------
# Background thread function
# -------------------------------
def process_cart_items(items):
    """Simulate robot navigation in background."""
    print("🚀 Starting background navigation thread...")
    db.collection("signals").document("done").set({"status": False, "current_product": None})

    for index, item in enumerate(items, start=1):
        print(f"Simulating movement to product {item} ({index}/{len(items)})")
        db.collection("signals").document("done").set({
            "status": False,
            "current_product": item,
            "current_index": index,
        "total_items": len(items)
        })
        time.sleep(1)

        # Wait for Firestore signal TRUE from user/robot
        while True:
            doc = db.collection("signals").document("done").get()
            signal = doc.to_dict().get("status", False)
            print(f"  Current Firestore signal: {signal}")

            if signal is True:
                break
            elif signal == "finished":
                print("  🏁 Finished signal detected — exiting early.")
                db.collection("signals").document("done").set({
                    "status": "finished",
                    "current_product": None
                })
                return

            time.sleep(0.5)

        print("  ✅ Goal reached. Resetting signal to False.")
        db.collection("signals").document("done").set({"status": False})
        time.sleep(0.3)

    print("🎯 All items completed.")
    db.collection("signals").document("done").set({
        "status": "finished",
        "current_product": None
    })
    print("✅ Final status set to 'finished' for React UI.")
    time.sleep(1)
    db.collection("signals").document("done").set({
        "status": False,
        "current_product": None
    })
    print("♻️ Reset Firestore signal to False — ready for next run.")


# -------------------------------
# Flask routes
# -------------------------------
@app.route("/go-to-cart", methods=["POST"])
def go_to_cart():
    data = request.get_json()
    items = data.get("items", [])
    print(f"🛒 Received cart: {items}")

    if not items:
        return {"error": "No items received"}, 400

    # Start the background navigation thread
    thread = threading.Thread(target=process_cart_items, args=(items,))
    thread.start()

    # Respond immediately to frontend (non-blocking)
    return {"message": "Navigation started", "items": items}, 200


@app.route("/", methods=["GET"])
def index():
    return {"status": "Local Flask Simulation running"}, 200


# -------------------------------
# Run server
# -------------------------------
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
