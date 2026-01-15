import { useState, useEffect } from "react";

const EdittPROfil = () => {
  // 🔹 User info
  const [userInfo, setUserInfo] = useState({
    name: "Ruchi Tiwari",
    email: "ruchi@example.com",
    contact: "9876543210",
  });

  // 🔹 Bookings
  const [hotelBookings, setHotelBookings] = useState([]);
  const [gardenBookings, setGardenBookings] = useState([]);

  // 🔹 Simulate fetching bookings
  useEffect(() => {
    setHotelBookings([
      { id: 1, hotel: "Hotel Garden", room: "Deluxe", date: "2026-01-20", amount: 5000 },
      { id: 2, hotel: "Ocean View", room: "Suite", date: "2026-01-25", amount: 8000 },
    ]);

    setGardenBookings([
      { id: 1, garden: "Rose Garden", date: "2026-01-18", slot: "9 AM - 11 AM" },
      { id: 2, garden: "Green Lawn", date: "2026-01-22", slot: "3 PM - 5 PM" },
    ]);
  }, []);

  const handleUserUpdate = (e) => {
    e.preventDefault();
    console.log("Updated user info:", userInfo);
    alert("Profile updated successfully!");
  };

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <h2 className="text-2xl font-semibold mb-4">Edit Profile</h2>

      {/* User Info Form */}
      <div className="bg-white shadow rounded-lg p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4">Personal Information</h3>
        <form onSubmit={handleUserUpdate} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Name"
            value={userInfo.name}
            onChange={(e) => setUserInfo({ ...userInfo, name: e.target.value })}
            className="border p-2 rounded"
          />
          <input
            type="email"
            placeholder="Email"
            value={userInfo.email}
            onChange={(e) => setUserInfo({ ...userInfo, email: e.target.value })}
            className="border p-2 rounded"
          />
          <input
            type="text"
            placeholder="Contact Number"
            value={userInfo.contact}
            onChange={(e) => setUserInfo({ ...userInfo, contact: e.target.value })}
            className="border p-2 rounded"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Update Profile
          </button>
        </form>
      </div>

      {/* Hotel Bookings */}
      <div className="bg-white shadow rounded-lg p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4">Hotel Bookings</h3>
        {hotelBookings.length > 0 ? (
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200">
                <th className="border px-3 py-2 text-left">Hotel</th>
                <th className="border px-3 py-2 text-left">Room</th>
                <th className="border px-3 py-2 text-left">Date</th>
                <th className="border px-3 py-2 text-left">Amount</th>
                <th className="border px-3 py-2 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {hotelBookings.map((b) => (
                <tr key={b.id} className="even:bg-gray-50">
                  <td className="border px-3 py-2">{b.hotel}</td>
                  <td className="border px-3 py-2">{b.room}</td>
                  <td className="border px-3 py-2">{b.date}</td>
                  <td className="border px-3 py-2">{b.amount}</td>
                  <td className="border px-3 py-2">
                    <button
                      onClick={() =>
                        setHotelBookings(hotelBookings.filter((h) => h.id !== b.id))
                      }
                      className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                    >
                      Cancel
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No hotel bookings.</p>
        )}
      </div>

      {/* Garden Bookings */}
      <div className="bg-white shadow rounded-lg p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4">Garden Bookings</h3>
        {gardenBookings.length > 0 ? (
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200">
                <th className="border px-3 py-2 text-left">Garden</th>
                <th className="border px-3 py-2 text-left">Date</th>
                <th className="border px-3 py-2 text-left">Slot</th>
                <th className="border px-3 py-2 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {gardenBookings.map((b) => (
                <tr key={b.id} className="even:bg-gray-50">
                  <td className="border px-3 py-2">{b.garden}</td>
                  <td className="border px-3 py-2">{b.date}</td>
                  <td className="border px-3 py-2">{b.slot}</td>
                  <td className="border px-3 py-2">
                    <button
                      onClick={() =>
                        setGardenBookings(gardenBookings.filter((g) => g.id !== b.id))
                      }
                      className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                    >
                      Cancel
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No garden bookings.</p>
        )}
      </div>
    </div>
  );
};

export default EdittPROfil;
