import { useEffect, useState } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const API_BASE = "http://localhost:5000/api/rooms";
const SOCKET_URL = "http://localhost:5000";

export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    floor: "",
    number: "",
    type: "",
    capacity: "",
    price: "",
    amenities: "",
    isAvailable: true,
  });

  // ---------------- GET ROOMS ----------------
  const fetchRooms = async () => {
    try {
      const res = await axios.get(API_BASE);
      setRooms(res.data);
    } catch (error) {
      console.error("Fetch rooms error:", error);
      toast.error("Failed to fetch rooms");
    }
  };

  // ---------------- SOCKET.IO LIVE NOTIFICATION ----------------
  useEffect(() => {
    fetchRooms();
    const socket = io(SOCKET_URL);

    socket.on("room-available", ({ roomId, room }) => {
      toast.success(`Room ${room.number} is now available! 🟢`);
      setRooms(prev =>
        prev.map(r =>
          r._id === roomId ? { ...r, isAvailable: true } : r
        )
      );
    });

    return () => socket.disconnect();
  }, []);

  // ---------------- CANCEL ROOM ----------------
  const cancelRoom = async (room) => {
    try {
      const res = await axios.put(`${API_BASE}/cancel/${room._id}`);
      toast.info(`Cancel request sent for room ${room.number}`);
      setRooms(prev =>
        prev.map(r => r._id === room._id ? res.data : r)
      );
    } catch (err) {
      console.error(err);
      toast.error("Failed to cancel room");
    }
  };

  // ---------------- ADD ROOM ----------------
  const addRoom = async (e) => {
    e.preventDefault();
    const payload = {
      floor: Number(form.floor),
      number: form.number,
      type: form.type,
      capacity: Number(form.capacity),
      price: Number(form.price),
      amenities: form.amenities
        ? form.amenities.split(",").map(a => a.trim())
        : [],
      isAvailable: form.isAvailable,
    };

    try {
      const res = await axios.post(`${API_BASE}/add`, payload);
      setRooms(prev => [...prev, res.data]);
      toast.success("Room added successfully");
      resetForm();
    } catch (error) {
      console.error(error);
      toast.error("Failed to add room");
    }
  };

  // ---------------- UPDATE ROOM ----------------
  const updateRoom = async (e) => {
    e.preventDefault();
    const payload = {
      floor: Number(form.floor),
      number: form.number,
      type: form.type,
      capacity: Number(form.capacity),
      price: Number(form.price),
      amenities: form.amenities
        ? form.amenities.split(",").map(a => a.trim())
        : [],
      isAvailable: form.isAvailable,
    };

    try {
      const res = await axios.put(`${API_BASE}/${editingId}`, payload);
      setRooms(prev =>
        prev.map(r => r._id === editingId ? res.data : r)
      );
      toast.success("Room updated successfully");
      closeModal();
    } catch (error) {
      console.error(error);
      toast.error("Failed to update room");
    }
  };

  // ---------------- DELETE ROOM ----------------
  const deleteRoom = async (id) => {
    if (!window.confirm("Delete this room?")) return;
    try {
      await axios.delete(`${API_BASE}/${id}`);
      setRooms(prev => prev.filter(r => r._id !== id));
      toast.success("Room deleted");
    } catch (error) {
      toast.error("Failed to delete room");
    }
  };

  // ---------------- EDIT ----------------
  const editRoom = (room) => {
    setEditingId(room._id);
    setForm({
      floor: room.floor,
      number: room.number,
      type: room.type,
      capacity: room.capacity,
      price: room.price,
      amenities: room.amenities?.join(", "),
      isAvailable: room.isAvailable,
    });
    setShowModal(true);
  };

  const resetForm = () => {
    setForm({
      floor: "",
      number: "",
      type: "",
      capacity: "",
      price: "",
      amenities: "",
      isAvailable: true,
    });
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
    resetForm();
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Room Management</h2>

      {/* Add Room Form */}
      <form onSubmit={addRoom} className="grid grid-cols-3 gap-4 mb-6">
        <input type="number" placeholder="Floor" value={form.floor}
          onChange={e => setForm({ ...form, floor: e.target.value })}
          className="border p-2" required />

        <input placeholder="Room Number" value={form.number}
          onChange={e => setForm({ ...form, number: e.target.value })}
          className="border p-2" required />

        <input placeholder="Type" value={form.type}
          onChange={e => setForm({ ...form, type: e.target.value })}
          className="border p-2" required />

        <input type="number" placeholder="Capacity" value={form.capacity}
          onChange={e => setForm({ ...form, capacity: e.target.value })}
          className="border p-2" required />

        <input type="number" placeholder="Price" value={form.price}
          onChange={e => setForm({ ...form, price: e.target.value })}
          className="border p-2" required />

        <input placeholder="Amenities (AC, WiFi)" value={form.amenities}
          onChange={e => setForm({ ...form, amenities: e.target.value })}
          className="border p-2 col-span-2" />

        <button className="col-span-3 bg-green-600 text-white py-2 rounded">
          Add Room
        </button>
      </form>

      {/* Rooms Table */}
      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th>Floor</th><th>Room</th><th>Type</th>
            <th>Capacity</th><th>Price</th>
            <th>Amenities</th><th>Available</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {rooms.map(room => (
            <tr key={room._id}>
              <td>{room.floor}</td>
              <td>{room.number}</td>
              <td>{room.type}</td>
              <td>{room.capacity}</td>
              <td>₹{room.price}</td>
              <td>{room.amenities?.join(", ")}</td>
              <td>{room.isAvailable ? "Yes" : "No"}</td>
              <td className="flex gap-2">
                <button onClick={() => editRoom(room)}
                  className="bg-blue-500 text-white px-2 rounded">
                  Edit
                </button>
                <button onClick={() => deleteRoom(room._id)}
                  className="bg-red-500 text-white px-2 rounded">
                  Delete
                </button>
                {!room.isAvailable && (
                  <button onClick={() => cancelRoom(room)}
                    className="bg-yellow-500 text-white px-2 rounded">
                    Cancel
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
        {/* RIGHT SIDE TOAST */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
      />

      {/* your routes / pages */}

      {/* Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white p-6 rounded w-[500px]">
            <h3 className="text-xl font-bold mb-4">Edit Room</h3>
            <form onSubmit={updateRoom} className="grid grid-cols-2 gap-3">
              <input value={form.floor} onChange={e => setForm({ ...form, floor: e.target.value })} className="border p-2" />
              <input value={form.number} onChange={e => setForm({ ...form, number: e.target.value })} className="border p-2" />
              <input value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} className="border p-2" />
              <input value={form.capacity} onChange={e => setForm({ ...form, capacity: e.target.value })} className="border p-2" />
              <input value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} className="border p-2" />
              <input value={form.amenities} onChange={e => setForm({ ...form, amenities: e.target.value })} className="border p-2 col-span-2" />
              <div className="col-span-2 flex justify-end gap-2">
                <button type="button" onClick={closeModal}
                  className="bg-gray-400 text-white px-4 py-2 rounded">
                  Cancel
                </button>
                <button className="bg-green-600 text-white px-4 py-2 rounded">
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
//

    

