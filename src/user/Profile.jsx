import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const Profile = () => {
  const [hotelBookings, setHotelBookings] = useState([]);
  const [gardenBookings, setGardenBookings] = useState([]);

  // Example: fetch bookings from API or use dummy data
  useEffect(() => {
    // 🔹 Replace this with real API calls
    setHotelBookings([
      { id: 1, hotel: "Hotel Garden", room: "Deluxe", date: "2026-01-20", amount: 5000 },
      { id: 2, hotel: "Ocean View", room: "Suite", date: "2026-01-25", amount: 8000 },
    ]);

    setGardenBookings([
      { id: 1, garden: "Rose Garden", date: "2026-01-18", slot: "9 AM - 11 AM" },
      { id: 2, garden: "Green Lawn", date: "2026-01-22", slot: "3 PM - 5 PM" },
    ]);
  }, []);

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <h2 className="text-2xl font-semibold mb-4">User Profile</h2>

      {/* User Info */}
      <div className="bg-white shadow rounded-lg p-6 mb-6">
        <p className="font-medium">Booking history & details</p>
        <p className="text-gray-600 mt-2">
          Here you can see all your hotel and garden bookings.
        </p>
      </div>

      {/* Hotel Booking History */}
      <div className="bg-white shadow rounded-lg p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4">Hotel Bookings</h3>
        {hotelBookings.length > 0 ? (
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200">
                <th className="border px-3 py-2 text-left">Hotel</th>
                <th className="border px-3 py-2 text-left">Room</th>
                <th className="border px-3 py-2 text-left">Date</th>
                <th className="border px-3 py-2 text-left">Amount (₹)</th>
              </tr>
            </thead>
            <tbody>
              {hotelBookings.map((b) => (
                <tr key={b.id} className="even:bg-gray-50">
                  <td className="border px-3 py-2">{b.hotel}</td>
                  <td className="border px-3 py-2">{b.room}</td>
                  <td className="border px-3 py-2">{b.date}</td>
                  <td className="border px-3 py-2">{b.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No hotel bookings yet.</p>
        )}
      </div>

      {/* Garden Booking History */}
      <div className="bg-white shadow rounded-lg p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4">Garden Bookings</h3>
        {gardenBookings.length > 0 ? (
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200">
                <th className="border px-3 py-2 text-left">Garden</th>
                <th className="border px-3 py-2 text-left">Date</th>
                <th className="border px-3 py-2 text-left">Slot</th>
              </tr>
            </thead>
            <tbody>
              {gardenBookings.map((b) => (
                <tr key={b.id} className="even:bg-gray-50">
                  <td className="border px-3 py-2">{b.garden}</td>
                  <td className="border px-3 py-2">{b.date}</td>
                  <td className="border px-3 py-2">{b.slot}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No garden bookings yet.</p>
        )}
      </div>

      {/* Edit Profile Button */}
      <div className="mt-6 text-right">
        <Link to="/profile/edit">
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
            Edit Profile
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Profile;
