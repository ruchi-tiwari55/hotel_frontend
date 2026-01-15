import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeService, clearCart } from "../redux/servicesCartSlice";

export default function Cart() {
  const { cart, totalPrice } = useSelector((state) => state.servicesCart);
  const dispatch = useDispatch();

  const handleRemove = (id) => dispatch(removeService(id));
  const handlePayment = () => {
    if(cart.length === 0){
      alert("Cart is empty ❌");
      return;
    }
    alert(`Payment of ₹${totalPrice} successful ✅`);
    dispatch(clearCart());
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg mt-6">
      <h2 className="text-xl font-bold mb-4">Cart</h2>
      {cart.length === 0 ? (
        <p className="text-gray-500">No services added yet</p>
      ) : (
        <div className="space-y-2">
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between items-center">
              <span>{item.item} ({item.serviceName})</span>
              <span>₹{item.price}</span>
              <button
                onClick={() => handleRemove(item.id)}
                className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          ))}
          <div className="mt-4 flex justify-between items-center font-bold">
            <span>Total:</span>
            <span>₹{totalPrice}</span>
          </div>
          <button
            onClick={handlePayment}
            className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Proceed to Payment
          </button>
        </div>
      )}
    </div>
  );
}
