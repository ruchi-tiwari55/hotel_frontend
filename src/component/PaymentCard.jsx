import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../redux/imageCartSlice";
import { useState } from "react";
import razorpayImg from "../images/razorpay.jpg"; // Success image

const PaymentCard = () => {
  const dispatch = useDispatch();
  const { items, totalAmount } = useSelector((state) => state.imageCart);

  const [showImage, setShowImage] = useState(false);

  // Show image popup directly
  const handlePaymentClick = () => {
    if (items.length === 0) return;
    setShowImage(true);      // Show image popup
    dispatch(clearCart());   // Clear cart if needed
  };


   ///other way se 

  //  const handlePayment = () => {
  //    const options = {
  //     key: "rzp_test_XXXXXXXXXX", // Replace with your Razorpay key
  //     amount: totalAmount * 100, // in paise
  //     currency: "INR",
  //     name: "Hotel Garden",
  //     description: "Room Booking Payment",
  //     image: "/logo.png",
  //     handler: function (response) {
  //       alert(
  //         "Payment Successful 🎉\nPayment ID: " + response.razorpay_payment_id
  //       );
  //       dispatch(clearBooking());
  //       setShowImage(true); // Show QR / success image
  //     },
  //     prefill: {
  //       name: "Guest User",
  //       email: "guest@example.com",
  //       contact: "9999999999",
  //     },
  //     method: {
  //       upi: true,
  //       card: false,
  //       netbanking: false,
  //       wallet: false,
  //     },
  //     theme: {
  //       color: "#16a34a",
  //     },
  //   };

  //   const rzp = new window.Razorpay(options);
  //   rzp.open();

   
  
  // };

  return (
    <>
      {/* Payment Card */}
      <div className="bg-white p-4 rounded-xl shadow">
        <h3 className="font-bold mb-3">Payment Summary</h3>

        {items.map((item) => (
          <div key={item.id} className="flex justify-between text-sm mb-2">
            <span>{item.title}</span>
            <span>₹2000</span>
          </div>
        ))}

        <hr className="my-2" />

        <div className="flex justify-between font-bold">
          <span>Total</span>
          <span>₹{totalAmount}</span>
        </div>

        {/* Proceed to Payment */}
        <button
          disabled={items.length === 0}
          onClick={handlePaymentClick}
          className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg disabled:bg-gray-400 hover:bg-green-700"
        >
          Proceed to Pay
        </button>

        <button
          onClick={() => dispatch(clearCart())}
          className="mt-2 w-full text-red-500 text-sm"
        >
          Clear Cart
        </button>
      </div>

      {/* Popup Image */}
      {showImage && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => setShowImage(false)}
        >
          <div
            className="bg-white p-4 rounded-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={razorpayImg}
              alt="Payment Successful"
              className="max-w-sm max-h-[80vh]"
            />
            <button
              onClick={() => setShowImage(false)}
              className="mt-2 w-full bg-red-600 text-white py-1 rounded-lg hover:bg-red-700"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default PaymentCard;
