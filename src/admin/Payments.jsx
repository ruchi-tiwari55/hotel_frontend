import { useState } from "react";
import razorpay from "../images/razorpay.jpg";

const PaymentsManagement = () => {
  const [showModal, setShowModal] = useState(false);
  const [showImage, setShowImage] = useState(false);
  const [paymentForm, setPaymentForm] = useState({
    bookingId: "",
    guestName: "",
    type: "Room",
    amount: "",
    status: "Pending",
    checkIn: "",
    checkOut: "",
  });

  const [payments, setPayments] = useState([
    {
      bookingId: "BK101",
      guestName: "Ruchi Tiwari",
      type: "Room",
      amount: 3500,
      status: "Paid",
      checkIn: "12 Jan 2026",
      checkOut: "14 Jan 2026",
    },
    {
      bookingId: "BK102",
      guestName: "Aman Singh",
      type: "Garden",
      amount: 2000,
      status: "Pending",
      checkIn: "13 Jan 2026",
      checkOut: "13 Jan 2026",
    },
  ]);

  // Add new payment
  const addPayment = () => {
    setPayments((prev) => [...prev, paymentForm]);
    setPaymentForm({
      bookingId: "",
      guestName: "",
      type: "Room",
      amount: "",
      status: "Pending",
      checkIn: "",
      checkOut: "",
    });
    setShowModal(false);
  };

  // Calculate total amount from pending payments
  const totalAmount = payments
    .filter((p) => p.status === "Pending")
    .reduce((sum, p) => sum + Number(p.amount), 0);

  // Show Razorpay QR code
  const handlePayment = () => {
    if (totalAmount === 0) return;
    setShowImage(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Page Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Payments & Check-In/Out
        </h2>

        {/* Buttons: Add Payment + QR */}
        <div className="flex gap-2">
          <button
            onClick={() => setShowModal(true)}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
          >
            Add Payment
          </button>

          {/* QR Code Button */}
          <button
            onClick={handlePayment}
            disabled={totalAmount === 0}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition"
          >
            QR Code
          </button>
        </div>
      </div>

      {/* Payments Table */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="p-3">Booking ID</th>
              <th className="p-3">Guest Name</th>
              <th className="p-3">Type</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Status</th>
              <th className="p-3">Check-In</th>
              <th className="p-3">Check-Out</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {payments.length === 0 && (
              <tr>
                <td colSpan="8" className="p-4 text-center text-gray-500">
                  No payments yet
                </td>
              </tr>
            )}
            {payments.map((p, index) => (
              <tr key={index} className="border-t">
                <td className="p-3">{p.bookingId}</td>
                <td className="p-3">{p.guestName}</td>
                <td className="p-3">{p.type}</td>
                <td className="p-3">₹{p.amount}</td>
                <td className="p-3">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      p.status === "Paid"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {p.status}
                  </span>
                </td>
                <td className="p-3">{p.checkIn}</td>
                <td className="p-3">{p.checkOut}</td>
                <td className="p-3 flex gap-2 justify-center">
                  <button className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">
                    View
                  </button>
                  <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
                    Refund
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ---------------- ADD PAYMENT MODAL ---------------- */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl p-6 w-96 shadow-lg relative">
            <h3 className="text-xl font-bold mb-4">Add Payment</h3>

            <input
              type="text"
              placeholder="Booking ID"
              value={paymentForm.bookingId}
              onChange={(e) =>
                setPaymentForm({ ...paymentForm, bookingId: e.target.value })
              }
              className="w-full p-2 mb-3 border rounded"
            />
            <input
              type="text"
              placeholder="Guest Name"
              value={paymentForm.guestName}
              onChange={(e) =>
                setPaymentForm({ ...paymentForm, guestName: e.target.value })
              }
              className="w-full p-2 mb-3 border rounded"
            />
            <select
              value={paymentForm.type}
              onChange={(e) =>
                setPaymentForm({ ...paymentForm, type: e.target.value })
              }
              className="w-full p-2 mb-3 border rounded"
            >
              <option value="Room">Room</option>
              <option value="Garden">Garden</option>
            </select>
            <input
              type="number"
              placeholder="Amount"
              value={paymentForm.amount}
              onChange={(e) =>
                setPaymentForm({ ...paymentForm, amount: e.target.value })
              }
              className="w-full p-2 mb-3 border rounded"
            />
            <select
              value={paymentForm.status}
              onChange={(e) =>
                setPaymentForm({ ...paymentForm, status: e.target.value })
              }
              className="w-full p-2 mb-3 border rounded"
            >
              <option value="Pending">Pending</option>
              <option value="Paid">Paid</option>
            </select>
            <input
              type="date"
              placeholder="Check-In Date"
              value={paymentForm.checkIn}
              onChange={(e) =>
                setPaymentForm({ ...paymentForm, checkIn: e.target.value })
              }
              className="w-full p-2 mb-3 border rounded"
            />
            <input
              type="date"
              placeholder="Check-Out Date"
              value={paymentForm.checkOut}
              onChange={(e) =>
                setPaymentForm({ ...paymentForm, checkOut: e.target.value })
              }
              className="w-full p-2 mb-3 border rounded"
            />

            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => setShowModal(false)}
                className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
              >
                Cancel
              </button>
              <button
                onClick={addPayment}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                Add Payment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- QR CODE POPUP ---------------- */}
      {showImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={() => setShowImage(false)}
        >
          <div className="bg-white p-4 rounded-lg relative">
            <img
              src={razorpay}
              alt="Razorpay QR Code"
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
    </div>
  );
};

export default PaymentsManagement;
