import React, { useState, useEffect } from "react";
import { onSnapshot } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import cartImg from "../../assets/cart.png"; 
import Type from '../../components/Type';
import { doc, setDoc } from "firebase/firestore";
import { db } from "../../firebase"; 

const CartNavigationPage = () => {
  const navigate = useNavigate();
  const [isMoving, setIsMoving] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false); 
  const [signalStatus, setSignalStatus] = useState("");
  const [currentProduct, setCurrentProduct] = useState("");
  const [progress, setProgress] = useState({ current: 0, total: 0 });
  const [isLastItem, setIsLastItem] = useState(false);


  // Listen to Firestore signal in real time
 useEffect(() => {
  const doneRef = doc(db, "signals", "done");

  const unsubscribe = onSnapshot(doneRef, (snapshot) => {
    const data = snapshot.data();
    if (!data) return;

    setSignalStatus(data.status);
    setCurrentProduct(data.current_product || "");
    setProgress({
      current: data.current_index || 0,
      total: data.total_items || 0,
    });

    // Detect last item
    if (data.current_index === data.total_items) {
      setIsLastItem(true);
    } else {
      setIsLastItem(false);
    }

    if (data.status === "finished") {
      setIsMoving(false);
      setIsCompleted(true);
    }
  });

  return () => unsubscribe();
}, []);

  // signal to Flask that user is done with current item
  const handleNextItem = async () => {
    try {
      setIsMoving(true); // disable button right away
      await setDoc(doc(db, "signals", "done"), { status: true });
      console.log("Firestore updated to TRUE");

      //alert("Next item signal sent to the robot ");
    } catch (error) {
      console.error("Error sending Next Item signal:", error);
      alert("Failed to send signal to robot. Check Firestore connection.");
      setIsMoving(false); // re-enable button on error
    }
  };

  const handleCheckout = () => {
    navigate("/checkout");
  };

  return (
    <section className="section__container bg-primary-light h-screen flex flex-col items-center justify-between text-center p-8 overflow-hidden">
      {/* Text at top */}
      <div>
        <h2 className="section__header capitalize text-3xl font-bold mb-4">
          Your cart is on the move 🛒
        </h2>
        <div className="section__subheader text-lg text-gray-700 max-w-2xl mx-auto">
          <Type texts={["ChaseCart is collecting your items...", "Press the button when you're ready to checkout!"]} />
        </div>
      </div>

      {/* Animated cart image in center */}
      <div className="flex-1 flex items-center justify-center relative w-full">
        <img
          src={cartImg}
          alt="Shopping cart"
          className="w-[400px] h-auto object-contain animate-moveCart"
        />
      </div>

      {/* Buttons at bottom */}
      <div className="flex flex-col sm:flex-row gap-4 mb-10">
        {!isCompleted && !isLastItem && (
          <button
            onClick={handleNextItem}
            disabled={isMoving} 
            className={`px-8 py-3 rounded-lg font-medium transition duration-300 ${
              isMoving
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-500 text-white hover:bg-blue-600"
            }`}
          >
            {isMoving ? "Moving..." : "Next Item"}
          </button>
        )}
        {isLastItem && !isCompleted && (
          <button
            onClick={handleCheckout}
            className="bg-pink-500 text-white px-8 py-3 rounded-lg font-medium hover:bg-green-600 transition duration-300"
          >
            I'm done → Checkout
            </button>
        )}
      </div>

      {/* Keyframes for cart animation */}
      <style>
        {`
          @keyframes moveCart {
            0% { transform: translateX(100%); }
            100% { transform: translateX(-100%); }
          }
          .animate-moveCart {
            animation: moveCart 6s linear infinite;
          }
        `}
      </style>
    </section>
  );
};

export default CartNavigationPage;
