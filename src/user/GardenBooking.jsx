import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const GardenBooking = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [form, setForm] = useState({
    garden: "Rose Garden",
    date: "",
    slot: "",
    name: "",
    contact: "",
  });

  const slots = ["9 AM - 11 AM", "11 AM - 1 PM", "3 PM - 5 PM", "6 PM - 9 PM"];

  const handleBook = () => {
    if (!form.name || !form.contact || !form.date || !form.slot) {
      toast.error("Please fill all fields!");
      return;
    }

    setBookings([...bookings, form]);
    setShowPopup(false);

    // Success notification
    toast.success(`Garden "${form.garden}" booked successfully!`);

    // Reset form
    setForm({ garden: "Rose Garden", date: "", slot: "", name: "", contact: "" });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Toast Container */}
      <ToastContainer position="top-right" autoClose={3000} />

      {/* Page Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Garden Booking</h2>
        <p className="text-gray-600">Book garden slots with calendar view</p>
      </div>

      {/* Booking Card */}
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select Garden
            </label>
            <select
              value={form.garden}
              onChange={(e) => setForm({ ...form, garden: e.target.value })}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:outline-none"
            >
              <option>Rose Garden</option>
              <option>Lotus Garden</option>
              <option>Green Lawn</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select Date
            </label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Time Slot */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Time Slot
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {slots.map((slot, index) => (
              <button
                key={index}
                onClick={() => setForm({ ...form, slot })}
                className={`border rounded-lg py-2 text-sm transition ${
                  form.slot === slot
                    ? "bg-green-500 text-white"
                    : "hover:bg-green-500 hover:text-white"
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>

        {/* Action */}
        <div className="flex justify-end">
          <button
            onClick={() => setShowPopup(true)}
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
          >
            Book Garden
          </button>
        </div>
      </div>

      {/* Popup Modal */}
      {showPopup && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => setShowPopup(false)}
        >
          <div
            className="bg-white w-11/12 md:w-1/3 rounded-xl p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-lg font-bold mb-4 text-center">
              Confirm Garden Booking
            </h2>

            <form className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="border p-2 rounded"
              />
              <input
                type="text"
                placeholder="Contact Number"
                value={form.contact}
                onChange={(e) => setForm({ ...form, contact: e.target.value })}
                className="border p-2 rounded"
              />
              <div className="flex justify-between mt-2">
                <button
                  type="button"
                  onClick={handleBook}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                >
                  Confirm Booking
                </button>
                <button
                  type="button"
                  onClick={() => setShowPopup(false)}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Bookings Table */}
      {bookings.length > 0 && (
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold mb-4">Your Bookings</h3>
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200">
                <th className="border px-3 py-2 text-left">Garden</th>
                <th className="border px-3 py-2 text-left">Date</th>
                <th className="border px-3 py-2 text-left">Slot</th>
                <th className="border px-3 py-2 text-left">Name</th>
                <th className="border px-3 py-2 text-left">Contact</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b, i) => (
                <tr key={i} className="even:bg-gray-50">
                  <td className="border px-3 py-2">{b.garden}</td>
                  <td className="border px-3 py-2">{b.date}</td>
                  <td className="border px-3 py-2">{b.slot}</td>
                  <td className="border px-3 py-2">{b.name}</td>
                  <td className="border px-3 py-2">{b.contact}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default GardenBooking;
