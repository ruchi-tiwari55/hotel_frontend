import axios from "axios";
import { useEffect, useState } from "react";

const API = "http://localhost:5000/api/garden";

export default function GardenManagement() {
  const [gardens, setGardens] = useState([]);
  const [form, setForm] = useState({
    name: "",
    pricePerSlot: "",
    location: "",
    capacity: "",
  });
  const [editId, setEditId] = useState(null); // edit mode

  // Fetch all gardens
  const fetchGardens = async () => {
    try {
      const res = await axios.get(API);
      setGardens(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch gardens ❌");
    }
  };

  useEffect(() => {
    fetchGardens();
  }, []);

  // Add or Update garden
  const saveGarden = async (e) => {
    e.preventDefault();

    const payload = {
      name: form.name,
      pricePerSlot: Number(form.pricePerSlot),
      location: form.location,
      capacity: Number(form.capacity),
    };

    try {
      if (editId) {
        await axios.put(`${API}/${editId}`, payload);
      } else {
        await axios.post(API, payload);
      }

      fetchGardens(); // refresh list
      setForm({ name: "", pricePerSlot: "", location: "", capacity: "" });
      setEditId(null);
    } catch (err) {
      console.error(err);
      alert("Garden save failed ❌");
    }
  };

  // Delete garden
  const deleteGarden = async (id) => {
    if (!window.confirm("Are you sure you want to delete this garden?")) return;

    try {
      await axios.delete(`${API}/${id}`);
      setGardens(gardens.filter((g) => g._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete garden ❌");
    }
  };

  // Edit garden → populate form
  const editGarden = (garden) => {
    setForm({
      name: garden.name,
      pricePerSlot: garden.pricePerSlot,
      location: garden.location,
      capacity: garden.capacity,
    });
    setEditId(garden._id);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ color: "#2c7a7b", marginBottom: "16px" }}>Garden Management</h2>

      {/* Form */}
      <form onSubmit={saveGarden} style={{ marginBottom: "24px", display: "flex", flexWrap: "wrap", gap: "8px" }}>
        <input
          placeholder="Garden Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
          style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc", flex: "1 1 200px" }}
        />
        <input
          placeholder="Price Per Slot"
          type="number"
          value={form.pricePerSlot}
          onChange={(e) => setForm({ ...form, pricePerSlot: e.target.value })}
          required
          style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc", flex: "1 1 120px" }}
        />
        <input
          placeholder="Location"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
          style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc", flex: "1 1 120px" }}
        />
        <input
          placeholder="Capacity"
          type="number"
          value={form.capacity}
          onChange={(e) => setForm({ ...form, capacity: e.target.value })}
          style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc", flex: "1 1 120px" }}
        />
        <button
          type="submit"
          style={{
            padding: "8px 16px",
            borderRadius: "4px",
            backgroundColor: editId ? "#f6ad55" : "#48bb78",
            color: "#fff",
            border: "none",
            cursor: "pointer",
          }}
        >
          {editId ? "Update Garden" : "Add Garden"}
        </button>
      </form>

      <hr style={{ marginBottom: "16px" }} />

      {/* Garden List */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
        {gardens.map((g) => (
          <div
            key={g._id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "12px",
              width: "220px",
              backgroundColor: "#edf2f7",
            }}
          >
            <p><b>Name:</b> {g.name}</p>
            <p><b>Price Per Slot:</b> ₹{g.pricePerSlot}</p>
            <p><b>Location:</b> {g.location}</p>
            <p><b>Capacity:</b> {g.capacity}</p>

            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "8px" }}>
              <button
                onClick={() => editGarden(g)}
                style={{
                  padding: "4px 8px",
                  borderRadius: "4px",
                  backgroundColor: "#4299e1",
                  color: "#fff",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Edit
              </button>
              <button
                onClick={() => deleteGarden(g._id)}
                style={{
                  padding: "4px 8px",
                  borderRadius: "4px",
                  backgroundColor: "#f56565",
                  color: "#fff",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
