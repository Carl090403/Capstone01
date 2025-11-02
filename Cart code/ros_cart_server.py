#!/usr/bin/env python3
"""
Flask server to receive cart items from the website,
fetch their coordinates from Firestore, and send navigation
goals to the ROS move_base stack one by one.
"""

from flask import Flask, request
import rospy, time
from geometry_msgs.msg import PoseStamped
from firebase_admin import credentials, firestore, initialize_app

# -------------------------------
# Firebase + ROS initialization
# -------------------------------

# Path to your Firebase service account key JSON
cred = credentials.Certificate("/home/pi/service-account.json")  # path to the service account json file
initialize_app(cred)
db = firestore.client()

# Init ROS node
rospy.init_node("cart_navigation_server", anonymous=True)
pub = rospy.Publisher("/move_base_simple/goal", PoseStamped, queue_size=10)

app = Flask(__name__)


# -------------------------------
# Helper functions
# -------------------------------

def send_goal(x, y, theta=0.0):
    """Publish a PoseStamped goal to move_base_simple/goal."""
    goal = PoseStamped()
    goal.header.frame_id = "map"
    goal.header.stamp = rospy.Time.now()
    goal.pose.position.x = x
    goal.pose.position.y = y
    goal.pose.orientation.w = 1.0  # Facing forward (no rotation)
    pub.publish(goal)
    rospy.loginfo(f"Sent goal: x={x:.2f}, y={y:.2f}, θ={theta:.2f}")


def wait_for_done_signal():
    """Wait for the client to press 'Done' in Firestore."""
    while True:
        doc = db.collection("signals").document("done").get()  # Update this if necessary
        if doc.exists and doc.to_dict().get("status") == True:
            rospy.loginfo("Done signal received — moving to next product.")
            db.collection("signals").document("done").set({"status": False})
            break
        time.sleep(1)


# -------------------------------
# Flask routes
# -------------------------------

@app.route("/go-to-cart", methods=["POST"])
def go_to_cart():
    """
    Expected JSON body:
    {
        "items": ["toothpaste", "milk", "bread"]
    }
    """
    try:
        data = request.get_json()
        items = data.get("items", [])

        rospy.loginfo(f"Received cart: {items}")

        for item_id in items:
            # Fetch product document by Firestore doc ID
            doc_ref = db.collection("products").document(item_id)
            doc = doc_ref.get()
            if not doc.exists:
                rospy.logwarn(f"Product {item_id} not found in Firestore.")
                continue

            product = doc.to_dict()
            pos = product.get("position")
            if not pos:
                rospy.logwarn(f"Product {item_id} has no position field.")
                continue

            # Send navigation goal
            send_goal(pos["x"], pos["y"], pos.get("theta", 0.0))

            # Wait for user "Done" confirmation before next goal
            wait_for_done_signal()

        rospy.loginfo("All products visited!")
        return {"message": "All goals completed"}, 200

    except Exception as e:
        rospy.logerr(f"Error in go_to_cart: {e}")
        return {"error": str(e)}, 500


@app.route("/", methods=["GET"])
def index():
    return {"status": "Cart Navigation Server running"}, 200


# -------------------------------
# Run Flask
# -------------------------------

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
